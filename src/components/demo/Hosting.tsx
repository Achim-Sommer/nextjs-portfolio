'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { useEffect, useRef } from 'react';
import { Eyebrow, Reveal, Section } from '../home/primitives';
import { eur, findProduct, PRICES_AS_OF } from '@/data/hosting-prices';

const ZAP_URL = 'https://zap-hosting.com/achim';
const COUPON = 'ZAPX-M26R79';

// Preise der Serverprodukte aus der zentralen Preisdatei (src/data/hosting-prices.ts)
const fromPrices = (id: string, name: string) => {
  const p = findProduct(id)!;
  return { name, monthly: eur(p.monthly), lifetime: `${eur(p.lifetime)} Lifetime` };
};

const PRODUCTS = [
  fromPrices('game', 'Gameserver'),
  fromPrices('vserver', 'Linux vServer'),
  fromPrices('vserver', 'Windows vServer'),
  fromPrices('vcore', 'vServer mit 4 Kernen'),
  fromPrices('dedi', 'Dedicated Server'),
  { name: 'TeamSpeak', monthly: '2,49 €', lifetime: '149,40 € Lifetime' },
  { name: 'Discord-Bot', monthly: '3,29 €', lifetime: '39,48 € Lifetime' },
];

export default function ZapHosting() {
  const [paused, setPaused] = useState(false);
  const band = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = band.current!;
    const obs = new IntersectionObserver(([entry]) => el.classList.toggle('running', entry.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COUPON);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Zwischenablage nicht verfügbar: Code steht ja sichtbar da
    }
  };

  return (
    <Section id="zap-hosting">
      <Reveal className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:pt-3">
          <Eyebrow>Empfehlung · Anzeige</Eyebrow>
        </div>

        <div className="lg:col-span-8">
          <div className="border border-line bg-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl">
                  Hosting, das ich selbst nutze.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                  Für Gameserver, vServer und Testumgebungen setze ich auf ZAP-Hosting. Für Lifetime-Pakete
                  brauchst du zusätzlich einen aktiven ZapX Pass. Bei Dedicated Servern kommt eine laufende
                  Gebühr pro Slot dazu.
                </p>
              </div>
              <Image
                src="/img/zap-hosting-logo.png"
                alt="ZAP-Hosting"
                width={2574}
                height={1022}
                sizes="120px"
                className="h-10 w-auto opacity-90"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copy}
                className="group inline-flex items-center gap-2 flex-wrap border border-dashed border-[#3a3a37] px-4 py-3 font-mono text-sm text-fg transition-colors duration-200 hover:border-accent"
                aria-label={`Rabattcode ${COUPON} kopieren`}
              >
                <span className="text-faint">Code</span>
                <span className="tracking-[0.12em]">{COUPON}</span>
                <span className="text-accent">−20 % auf Miete</span>
                {copied ? (
                  <FiCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                ) : (
                  <FiCopy className="h-4 w-4 text-muted group-hover:text-fg" aria-hidden="true" />
                )}
              </button>
              <a
                href={ZAP_URL}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="group inline-flex items-center gap-2 bg-fg px-5 py-3 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-accent"
              >
                Zu ZAP-Hosting
                <FiArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Code kopiert' : ''}
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 flex justify-between items-center gap-3 text-xs text-muted">
        <span>Preise · Stand {PRICES_AS_OF}</span>
        <button
          type="button"
          className="zapToggle py-3 hover:text-accent"
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? 'Laufband starten' : 'Laufband pausieren'}
        </button>
      </div>
      <div ref={band} className="zapView" data-paused={paused}>
        <div className="zapRail">
          {[0, 1].map((copyIndex) => (
            <ul key={copyIndex} aria-hidden={copyIndex === 1}>
              {PRODUCTS.map((product) => (
                <li key={product.name}>
                  <div>
                    <p className="text-lg font-medium">{product.name}</p>
                    <p className="mt-1 font-mono text-xs text-muted">{product.lifetime}</p>
                  </div>
                  <p className="font-mono text-sm whitespace-nowrap">
                    <span className="text-muted">ab </span>
                    {product.monthly}
                    <span className="text-muted">/Monat</span>
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </Section>
  );
}
