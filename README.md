# Next.js Portfolio

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE.md)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC)](https://tailwindcss.com/)

Portfolio und Blog von Achim Sommer. Live: [achimsommer.com](https://achimsommer.com)

![Startseite von achimsommer.com](docs/screenshot.webp)

## Funktionen

- **Startseite** mit 3D-Netzwerk im Hero (React Three Fiber) und einem Ausweis am Umhängeband, der sich mit der Maus ziehen lässt
- **Aktivitätskalender**, der GitHub- und GitLab-Beiträge zusammenführt (`/api/contributions`)
- **Blog** aus Markdown/MDX mit Tag-Seiten, Inhaltsverzeichnis, Lesefortschritt, Suche und Filter
- **Interaktive Artikel-Bausteine**: RAM-Rechner, Break-even-Diagramm, Tabellen, Hinweisboxen, Codeblöcke
- **Eigene Rechner-Seite** unter `/server-ram-rechner`
- **Landingpages** für Palworld und FiveM
- **Kontaktformular** über Resend
- **PWA** mit Offline-Seite (Serwist)
- **SEO**: strukturierte Daten (Person, WebSite, BlogPosting, Breadcrumbs, FAQ), Sitemap mit Änderungsdatum, RSS, Vorschaubilder pro Artikel
- **Analytics** datenschutzfreundlich mit Umami

## Technik

| Bereich | Einsatz |
| --- | --- |
| Framework | Next.js 16 (App Router für Startseite und Rechtliches, Pages Router für Blog und Landingpages) |
| Sprache | TypeScript, React 19 |
| Styling | Tailwind CSS 3, IBM Plex über `next/font` |
| 3D und Animation | React Three Fiber, Framer Motion |
| Inhalte | MDX mit next-mdx-remote, remark-gfm, rehype-slug |
| Bilder | sharp (Vorschaubilder aus Diagrammen) |
| Hosting | Coolify auf eigenem Server |

## Schnellstart

```bash
git clone https://github.com/Achim-Sommer/nextjs-portfolio.git
cd nextjs-portfolio
npm install
cp .env.example .env.local   # Werte eintragen
npm run dev
```

Danach läuft die Seite unter http://localhost:3000.

### Umgebungsvariablen

| Variable | Zweck |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Kanonische Domain, z. B. `https://achimsommer.com` |
| `GITHUB_TOKEN` | Repositories und Beiträge von GitHub |
| `NEXT_PUBLIC_UMAMI_URL`, `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Umami-Tracking (optional) |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Kontaktformular |

## Blogartikel schreiben

1. Neue Datei in `content/blog/<slug>.md` anlegen.
2. Frontmatter ausfüllen:

```yaml
---
title: 'Titel des Artikels'
description: 'Beschreibung für Google, 140 bis 160 Zeichen'
date: '2026-10-02'
lastModified: '2026-10-02'
tags: ['Self-Hosting', 'Docker']
featured: false
---
```

3. Im Text stehen diese Komponenten zur Verfügung:

```mdx
<Figure src="/img/blog/<slug>/bild.webp" alt="..." width={1600} height={900} caption="..." />
<Tip>Hinweis</Tip>
<ZapHostingCta href="..." title="..." description="..." buttonText="..." />
<RamRechner />
<BreakEvenChart initial="vserver" />
```

Ein eigenes Titelbild (JPG, 1200 × 675) unter `public/img/blog/covers/<slug>.jpg` erscheint im Artikel, auf der Startseite und in Link-Vorschauen. Ohne Titelbild nutzt die Seite das beim Build erzeugte Diagrammbild (`ogDiagram` oder das erste `<Figure>`), sofern vorhanden. Andernfalls erzeugt `/api/og` ein neutrales Bild mit dem Artikeltitel. Preise für Break-even-Diagramm und Tabellen stehen zentral in `src/data/hosting-prices.ts`.

## Scripts

| Befehl | Zweck |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Produktions-Build (erzeugt vorher die Vorschaubilder) |
| `npm run start` | Produktionsserver |
| `npm run lint` | ESLint |
| `npm run og-images` | Vorschaubilder aus Diagrammen neu erzeugen |
| `npm run generate-pwa-assets` | App-Icons aus dem Logo erzeugen |

## Lizenz

MIT, siehe [LICENSE.md](LICENSE.md).

## Startseite auf Deutsch und Englisch

Die Startseite wählt Deutsch für DE, AT und CH und Englisch für andere Länder. Nur die Startseite wird automatisch weitergeleitet; `/en` ist direkt erreichbar, Blog und bestehende Unterseiten bleiben unverändert. Der DE/EN-Schalter speichert die manuelle Wahl im funktionalen Cookie `portfolio_language`. Ist kein Land ermittelbar, entscheidet die bevorzugte Browsersprache; ohne Browserangabe bleibt die Startseite auf Deutsch.

Die Länderzuordnung verwendet offline die GeoLite2-Daten von [MaxMind](https://www.maxmind.com) aus der gebündelten `geoip-country`-Abhängigkeit. Es erfolgt kein externer Dienstaufruf pro Besucher. Bei direktem Coolify-/Traefik-Ingress muss der Anwendungscontainer ausschließlich über den Proxy zugänglich sein; der Proxy ersetzt oder ergänzt den tatsächlichen Client rechts im `X-Forwarded-For`-Header. Bei einem vorgeschalteten CDN oder weiteren Proxys kann stattdessen `PORTFOLIO_COUNTRY_HEADER` gesetzt werden. Dies nur für einen vom vertrauenswürdigen Ingress überschriebenen Länder-Header aktivieren; den direkten Zugriff zum Ursprung absichern. Eine vorgeschaltete Cache-Regel muss `Cache-Control: private, no-store` für `/` und die Sprachwechsel-Redirects respektieren. Die IP-Zuordnung bleibt bei VPNs und ähnlichen Verbindungen ungenau; der Sprachschalter hat deshalb Vorrang.
