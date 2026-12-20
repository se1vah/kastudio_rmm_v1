import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const CONFIGURED_PUBLIC_ORIGIN = process.env.APP_PUBLIC_URL
  ? new URL(process.env.APP_PUBLIC_URL || "https://129.203.102.197:3000").origin
  : null;

function resolvePublicOrigin(request: NextRequest): string {
  if (CONFIGURED_PUBLIC_ORIGIN) {
    return CONFIGURED_PUBLIC_ORIGIN;
  }

  const forwardedHost = request.headers
    .get('x-forwarded-host')
    ?.split(',')[0]
    ?.trim();
  const host = forwardedHost || request.headers.get('host')?.trim();

  if (host) {
    const forwardedProto = request.headers
      .get('x-forwarded-proto')
      ?.split(',')[0]
      ?.trim()
      .toLowerCase();
    const protocol = forwardedProto || request.nextUrl.protocol.replace(':', '');
    return `${protocol}://${host}`;
  }

  return request.nextUrl.origin;
}

/**
 * Build a redirect URL anchored to the configured or forwarded public origin.
 * Preserves any provided query parameters without leaking internal proxy hosts.
 */
function buildPublicUrl(
  request: NextRequest,
  path: string,
  queryParams?: Record<string, string | undefined | null>
): URL {
  const url = new URL(path, resolvePublicOrigin(request));
  if (queryParams) {
    for (const [key, value] of Object.entries(queryParams)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, value);
      }
    }
  }
  return url;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = request.cookies.get('auth_token')?.value;
  // Rewrite /favicon.ico to /api/favicon to serve the uploaded studio logo
  if (pathname === '/favicon.ico') {
    return NextResponse.rewrite(new URL('/api/favicon', request.url));
  }

  // Pass through static assets, Next internal files, and API endpoints
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Redirect unauthenticated users to /login
  if (!authToken && pathname !== '/login') {
    const loginUrl = buildPublicUrl(
      request,
      '/login',
      pathname !== '/' ? { redirect: pathname } : undefined
    );
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users accessing /login back to home /
  if (authToken && pathname === '/login') {
    return NextResponse.redirect(buildPublicUrl(request, '/'));
  }

  return NextResponse.next();
}
