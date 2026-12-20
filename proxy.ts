import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const DEFAULT_PUBLIC_ORIGIN = 'https://129.203.102.197:3000';
const PUBLIC_URL = new URL(process.env.APP_PUBLIC_URL || DEFAULT_PUBLIC_ORIGIN);

function getRequestHost(request: NextRequest): string {
  const forwardedHost = request.headers
    .get('x-forwarded-host')
    ?.split(',')[0]
    ?.trim();
  return forwardedHost || request.headers.get('host')?.trim() || request.nextUrl.host;
}

function isLocalHost(host: string): boolean {
  const hostname = host.replace(/^\[|\]$/g, '').split(':')[0].toLowerCase();
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '::1';
}

function resolvePublicOrigin(request: NextRequest): string {
  if (process.env.APP_PUBLIC_URL) {
    return PUBLIC_URL.origin;
  }

  const host = getRequestHost(request);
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
  queryParams?: Record<string, string | undefined | null>,
  originOverride?: string
): URL {
  const url = new URL(path, originOverride || resolvePublicOrigin(request));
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

  // Redirect non-local traffic on other hosts (e.g. kastudio.vercel.app) to PUBLIC_URL
  const requestHost = getRequestHost(request);
  if (!isLocalHost(requestHost) && requestHost !== PUBLIC_URL.host) {
    const targetUrl = buildPublicUrl(request, pathname, undefined, PUBLIC_URL.origin);
    targetUrl.search = request.nextUrl.search;
    return NextResponse.redirect(targetUrl);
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
