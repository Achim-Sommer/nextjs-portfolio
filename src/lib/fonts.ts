import localFont from 'next/font/local';

/**
 * Schriften der Seite, genutzt von app/layout.tsx und vom Pages-Router (Blog).
 *
 * Die Dateien liegen lokal in src/fonts, damit der Build keine Verbindung zu
 * Google Fonts braucht. Mit next/font/google brach der Build auf dem
 * Coolify-Server ab, sobald Google dort Font-URLs ohne Dateiendung auslieferte.
 * Quelle: Google Fonts (SIL Open Font License), Subset latin.
 */
export const plexSans = localFont({
  src: '../fonts/ibm-plex-sans-latin-variable.woff2',
  weight: '400 600',
  style: 'normal',
  display: 'swap',
  variable: '--font-plex-sans',
  fallback: ['system-ui', 'sans-serif'],
});

export const plexMono = localFont({
  src: '../fonts/ibm-plex-mono-latin-400.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  variable: '--font-plex-mono',
  fallback: ['ui-monospace', 'monospace'],
});
