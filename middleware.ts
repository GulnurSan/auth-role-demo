import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth_token')?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith('/login');
  const isHomePage = pathname === '/';
  const isDashboardPage = pathname.startsWith('/dashboard');

  // Kullanıcı giriş yapmamışsa ve korumalı sayfaya gitmeye çalışıyorsa
  if (!token && isDashboardPage) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Kullanıcı giriş yapmışsa ve login veya ana sayfaya gitmeye çalışıyorsa
  if (token && (isAuthPage || isHomePage)) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Admin sayfasına erişim kontrolü (RBAC)
  if (token && pathname.startsWith('/dashboard/admin-settings')) {
    try {
      const user = JSON.parse(token);
      if (user.role !== 'ADMIN') {
        return NextResponse.redirect(new URL('/dashboard/unauthorized', request.url));
      }
    } catch (e) {
      // Hatalı token durumunda giriş sayfasına at
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/login', '/dashboard/:path*'],
};
