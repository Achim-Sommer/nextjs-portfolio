/// <reference lib="webworker" />
import { defaultCache } from '@serwist/next/worker';
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
import { NetworkOnly, Serwist } from 'serwist';

declare global {
  interface WorkerGlobalScope extends SerwistGlobalConfig {
    // Wird von @serwist/next zur Build-Zeit mit dem Precache-Manifest ersetzt.
    __SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
  }
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  // defaultCache deckt ab, was vorher als runtimeCaching von Hand in der
  // next.config gepflegt wurde (Fonts, Bilder, next-image, next-data, JS,
  // CSS, Audio) und zusaetzlich Videos, API- und Cross-Origin-Requests.
  runtimeCaching: [
    {
      // Keine länderabhängigen HTML-Antworten oder Weiterleitungen in der PWA speichern.
      matcher: ({ url }) => url.origin === self.location.origin && url.pathname === '/',
      handler: new NetworkOnly(),
    },
    ...defaultCache,
  ],
  fallbacks: {
    entries: [
      {
        url: '/offline',
        matcher({ request }) {
          return request.destination === 'document';
        },
      },
    ],
  },
});

serwist.addEventListeners();
