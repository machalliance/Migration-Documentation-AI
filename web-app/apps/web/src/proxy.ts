import type { NextRequest } from 'next/server';

import { NextResponse } from 'next/server';

// TODO: Refactor
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === '/') {
    return NextResponse.next();
  } else if (pathname.startsWith('/api')) {
    return NextResponse.next();
  } else if (pathname.startsWith('/collection')) {
    return NextResponse.next();
  } else if (pathname.startsWith('/company')) {
    return new NextResponse(null, {
      status: 501,
    });
  } else if (pathname.startsWith('/help')) {
    return new NextResponse(null, {
      status: 501,
    });
  } else if (pathname.startsWith('/product')) {
    return NextResponse.next();
  } else if (pathname.startsWith('/_next')) {
    return NextResponse.next();
  } else if (
    pathname.endsWith('favicon.ico') ||
    pathname.endsWith('icon.svg')
  ) {
    return NextResponse.next();
  } else if (
    pathname.endsWith('sitemap.xml') ||
    pathname.endsWith('robots.txt')
  ) {
    return NextResponse.next();
  } else if (pathname.endsWith('.map')) {
    return NextResponse.next();
  } else {
    return NextResponse.redirect(new URL(req.url));
  }
}
