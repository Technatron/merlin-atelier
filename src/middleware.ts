import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Minimal middleware - expand for protected routes as needed
export function middleware(request: NextRequest) {
  // Example: protect routes that start with /account
  // const sessionCookie = request.cookies.get('better-auth.session_token');
  // if (request.nextUrl.pathname.startsWith('/account') && !sessionCookie) {
  //   const redirectUrl = new URL('/sign-in', request.url);
  //   redirectUrl.searchParams.set('callbackUrl', request.nextUrl.pathname);
  //   return NextResponse.redirect(redirectUrl);
  // }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};