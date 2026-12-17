import { NextResponse, type NextRequest } from 'next/server';
import geoip from 'geoip-country';
import { asCountry, asHomeLocale, automaticHomeLocale, proxyClientIp } from './lib/home-locale';

const preference = 'portfolio_language';
const cache = 'private, no-store';

function detectedCountry(request: NextRequest) {
  // Set this only if the ingress overwrites the header and the app is not directly reachable.
  const countryHeader = process.env.PORTFOLIO_COUNTRY_HEADER;
  const fromIngress = countryHeader && /^[A-Za-z0-9-]+$/.test(countryHeader)
    ? asCountry(request.headers.get(countryHeader))
    : undefined;
  if (fromIngress) return fromIngress;

  const ip = proxyClientIp(request.headers.get('x-forwarded-for'));
  return ip ? asCountry(geoip.lookup(ip)?.country) : undefined;
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams, protocol } = request.nextUrl;
  if (!['GET', 'HEAD'].includes(request.method) || (pathname !== '/' && pathname !== '/en')) {
    return NextResponse.next();
  }

  const explicit = asHomeLocale(searchParams.get('lang'));
  if (!explicit && pathname === '/en') return NextResponse.next();

  const locale = explicit ?? asHomeLocale(request.cookies.get(preference)?.value) ??
    automaticHomeLocale(detectedCountry(request), request.headers.get('accept-language'));
  const destination = locale === 'en' ? '/en' : '/';

  let response: NextResponse;
  if (explicit || destination !== pathname) {
    const query = new URLSearchParams(searchParams);
    if (explicit) query.delete('lang');
    const search = query.size ? `?${query}` : '';
    // Use a configured origin rather than trusting a client-supplied Host header.
    const origin = process.env.PORTFOLIO_SITE_ORIGIN ??
      (process.env.NODE_ENV === 'development' ? request.nextUrl.origin : process.env.NEXT_PUBLIC_SITE_URL) ??
      'https://achimsommer.com';
    response = NextResponse.redirect(new URL(`${destination}${search}`, origin), 307);
  } else {
    response = NextResponse.next();
  }

  response.headers.set('Cache-Control', cache);
  response.headers.set('Vary', 'Accept-Language, Cookie');
  if (explicit) {
    response.cookies.set(preference, explicit, {
      path: '/',
      maxAge: 60 * 60 * 24 * 365,
      sameSite: 'lax',
      httpOnly: true,
      secure: protocol === 'https:' || request.headers.get('x-forwarded-proto') === 'https',
    });
  }
  return response;
}

export const config = { matcher: ['/', '/en'] };
