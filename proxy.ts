import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const authToken = request.cookies.get('auth_token')?.value;
  // Rewrite /favicon.ico to /api/favicon to serve the uploaded studio logo
  if (pathname === '/favicon.ico') {
    return NextResponse.rewrite(new URL('/api/favicon', request.url));
  }
  console.log("")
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
    const loginUrl = new URL('/login', request.url);
    if (pathname !== '/') {
      loginUrl.searchParams.set('redirect', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users accessing /login back to home /
  if (authToken && pathname === '/login') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}
