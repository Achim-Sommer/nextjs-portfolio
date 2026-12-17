import { isIP } from 'node:net';

export type HomeLocale = 'de' | 'en';

export function asHomeLocale(value: string | null | undefined): HomeLocale | undefined {
  return value === 'de' || value === 'en' ? value : undefined;
}

const germanCountries = new Set(['DE', 'AT', 'CH']);

export function asCountry(value: string | null | undefined): string | undefined {
  const country = value?.trim().toUpperCase();
  return country && /^[A-Z]{2}$/.test(country) && !['XX', 'ZZ', 'EU', 'AP', 'T1'].includes(country)
    ? country
    : undefined;
}

/** A trusted reverse proxy overwrites or appends the connecting peer on the right. */
export function proxyClientIp(forwardedFor: string | null): string | undefined {
  const ip = forwardedFor?.split(',').at(-1)?.trim();
  return ip && isIP(ip) ? ip : undefined;
}

function browserLocale(header: string | null): HomeLocale {
  const preferences = header?.split(',').map((entry) => {
    const [tag, ...options] = entry.trim().toLowerCase().split(';');
    const qOption = options.map((v) => v.trim()).find((v) => v.startsWith('q='));
    return { tag, quality: qOption ? Number(qOption.slice(2)) : 1 };
  }).filter(({ tag, quality }) => /^[a-z]{2,3}(?:-[a-z0-9]+)*$/.test(tag) && quality > 0 && quality <= 1);
  const primary = preferences?.sort((a, b) => b.quality - a.quality)[0]?.tag;
  return !primary || primary.split('-')[0] === 'de' ? 'de' : 'en';
}

export function automaticHomeLocale(country: string | undefined, acceptLanguage: string | null): HomeLocale {
  return country ? (germanCountries.has(country) ? 'de' : 'en') : browserLocale(acceptLanguage);
}
