import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith('/login');
  const isHomePage = pathname === '/';
  const isDashboardPage = pathname.startsWith('/dashboard');

  // If user is not authenticated and attempts to access protected dashboard routes
  if (!token && isDashboardPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // If user is authenticated and attempts to access auth or index pages
  if (token && (isAuthPage || isHomePage)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Role-Based Access Control (RBAC) verification for admin settings
  if (token && pathname.startsWith('/dashboard/admin-settings')) {
    try {
      const user = JSON.parse(token);
      if (user.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard/unauthorized', request.url));
      }
    } catch (e) {
      // In case of malformed token, redirect to login page
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/dashboard/:path*'],
};
