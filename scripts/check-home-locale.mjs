/** Start with PORTFOLIO_SITE_ORIGIN=http://localhost:3000, then run this script against that URL. */
import assert from 'node:assert/strict';

const base = process.argv[2] ?? 'http://localhost:3000';
const examples = {
  DE: '217.0.43.1',
  AT: '80.120.0.1',
  CH: '195.186.1.111',
  ES: '80.58.61.250',
  AL: '79.106.102.1',
  DEv6: '2003:0:1301:8000::1',
};

function get(path, headers = {}) {
  return fetch(new URL(path, base), { redirect: 'manual', headers });
}

function location(response) {
  const header = response.headers.get('location');
  if (!header) return null;
  const url = new URL(header, base);
  assert.equal(url.origin, new URL(base).origin);
  return url.pathname + url.search;
}

function expectPrivate(response) {
  assert.match(response.headers.get('cache-control') ?? '', /no-store/);
}

for (const [country, ip] of Object.entries(examples)) {
  const de = country.startsWith('DE') || country === 'AT' || country === 'CH';
  const response = await get('/', {
    'x-forwarded-for': ip,
    'accept-language': de ? 'en-US' : 'de-DE', // IP country, not browser, must win
  });
  assert.equal(response.status, de ? 200 : 307, country);
  expectPrivate(response);
  if (de) assert.match(await response.text(), /<html[^>]+lang="de"/);
  else assert.equal(location(response), '/en');
}

const chain = await get('/?utm_source=check', { 'x-forwarded-for': `${examples.DE}, ${examples.ES}` });
assert.equal(chain.status, 307);
assert.equal(location(chain), '/en?utm_source=check');

const unknown = await get('/', { 'x-forwarded-for': '127.0.0.1', 'accept-language': 'de;q=0.1, sq-AL;q=1' });
assert.equal(location(unknown), '/en');

const manual = await get('/?lang=de&utm_source=check', { 'x-forwarded-for': examples.ES });
assert.equal(manual.status, 307);
assert.equal(location(manual), '/?utm_source=check');
expectPrivate(manual);
const cookie = manual.headers.get('set-cookie')?.split(';')[0];
assert.equal(cookie, 'portfolio_language=de');
const preference = await get('/', { 'x-forwarded-for': examples.ES, cookie });
assert.equal(preference.status, 200);
assert.match(await preference.text(), /<html[^>]+lang="de"/);

const manualEnglish = await get('/en?lang=en', { 'x-forwarded-for': examples.DE });
assert.equal(manualEnglish.status, 307);
assert.equal(location(manualEnglish), '/en');
assert.match(manualEnglish.headers.get('set-cookie') ?? '', /^portfolio_language=en;/);
const english = await get('/en', { 'x-forwarded-for': examples.DE, cookie });
assert.equal(english.status, 200);
const html = await english.text();
assert.match(html, /<html[^>]+lang="en"/);
assert.match(html, /hrefLang="de"/i);
assert.match(html, /hrefLang="en"/i);
assert.match(html, /href="\/\?lang=de"/);
assert.match(html, /href="\/en\?lang=en"/);

for (const [path, lang, status] of [
  ['/blog/ark-server-mieten', 'de', 200],
  ['/kontakt', 'de', 200],
  ['/datenschutz', 'de', 200],
  ['/impressum', 'de', 200],
  ['/en/server-ram-calculator', 'en', 200],
  ['/not-a-real-portfolio-page', 'de', 404],
]) {
  const response = await get(path, { 'x-forwarded-for': examples.ES });
  assert.equal(response.status, status, path);
  assert.match(await response.text(), new RegExp(`<html[^>]+lang="${lang}"`));
}
const sitemap = await get('/sitemap.xml');
assert.match(await sitemap.text(), /<loc>https:\/\/achimsommer\.com\/en<\/loc>/);

console.log('Portfolio locale: DE/AT/CH, ES/AL, IPv6, fallback, override and untouched routes OK.');
