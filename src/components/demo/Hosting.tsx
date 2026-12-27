'use client';

import { usePortfolioLocale } from './locale';
import { useState } from 'react';
import Image from 'next/image';
import { FiArrowUpRight, FiCheck, FiCopy } from 'react-icons/fi';
import { useEffect, useRef } from 'react';
import { Eyebrow, Reveal, Section } from '../home/primitives';
import { eur, findProduct, PRICES_AS_OF, PRICES_AS_OF_EN } from '@/data/hosting-prices';

const ZAP_URL = 'https://zap-hosting.com/achim';
const COUPON = 'ZAPX-M26R79';

// Preise der Serverprodukte aus der zentralen Preisdatei (src/data/hosting-prices.ts)
const fromPrices = (id: string, name: string, en = name) => {
  const p = findProduct(id)!;
  return { name, en, monthly: p.monthly, lifetime: p.lifetime };
};

const PRODUCTS = [
  fromPrices('game', 'Gameserver', 'Game server'),
  fromPrices('vserver', 'Linux vServer'),
  fromPrices('vserver', 'Windows vServer'),
  fromPrices('vcore', 'vServer mit 4 Kernen', '4-core vServer'),
  fromPrices('dedi', 'Dedicated Server', 'Dedicated server'),
  { name: 'TeamSpeak', en: 'TeamSpeak', monthly: 2.49, lifetime: 149.4 },
  { name: 'Discord-Bot', en: 'Discord bot', monthly: 3.29, lifetime: 39.48 },
];

export default function ZapHosting() {
  const { t, locale } = usePortfolioLocale();
  const price = (value: number) => locale === "de" ? eur(value) : new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(value);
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
          <Eyebrow>{t("Empfehlung · Anzeige", "Recommendation · Advertisement")}</Eyebrow>
        </div>

        <div className="lg:col-span-8">
          <div className="border border-line bg-surface p-6 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl">
                  {t("Hosting, das ich selbst nutze.", "Hosting I use myself.")}
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">
                  {t("Für Gameserver, vServer und Testumgebungen setze ich auf ZAP-Hosting. Für Lifetime-Pakete brauchst du zusätzlich einen aktiven ZapX Pass. Bei Dedicated Servern kommt eine laufende Gebühr pro Slot dazu.", "I use ZAP-Hosting for game servers, virtual servers and test environments. Lifetime plans also require an active ZapX Pass. Dedicated servers have an ongoing fee per slot.")}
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
                aria-label={t(`Rabattcode ${COUPON} kopieren`, `Copy discount code ${COUPON}`)}
              >
                <span className="text-faint">Code</span>
                <span className="tracking-[0.12em]">{COUPON}</span>
                <span className="text-accent">{t("−20 % auf Miete", "20% off rental plans")}</span>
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
                {t("Zu ZAP-Hosting", "Visit ZAP-Hosting")}
                <FiArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <span className="sr-only" aria-live="polite">
                {copied ? t('Code kopiert', 'Code copied') : ''}
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 flex justify-between items-center gap-3 text-xs text-muted">
        <span>{t(`Preise · Stand ${PRICES_AS_OF}`, `Prices · As of ${PRICES_AS_OF_EN}`)}</span>
        <button
          type="button"
          className="zapToggle py-3 hover:text-accent"
          onClick={() => setPaused((v) => !v)}
        >
          {paused ? t('Laufband starten', 'Resume price ticker') : t('Laufband pausieren', 'Pause price ticker')}
        </button>
      </div>
      <div ref={band} className="zapView" data-paused={paused}>
        <div className="zapRail">
          {[0, 1].map((copyIndex) => (
            <ul key={copyIndex} aria-hidden={copyIndex === 1}>
              {PRODUCTS.map((product) => (
                <li key={product.name}>
                  <div>
                    <p className="text-lg font-medium">{t(product.name, product.en)}</p>
                    <p className="mt-1 font-mono text-xs text-muted">{price(product.lifetime)} Lifetime</p>
                  </div>
                  <p className="font-mono text-sm whitespace-nowrap">
                    <span className="text-muted">{t("ab ", "From ")}</span>
                    {price(product.monthly)}
                    <span className="text-muted">{t("/Monat", "/month")}</span>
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
