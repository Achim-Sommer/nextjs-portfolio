'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiChevronDown, FiServer, FiX } from 'react-icons/fi';
import { eur, findProduct, PASS_MONTHLY } from '@/data/hosting-prices';

const VSERVER = findProduct('vserver')!;
const STORAGE_KEY = 'blog-zap-ad-dismissed-v1';

/**
 * Kleine, standardmäßig eingeklappte Anzeige nach der Hälfte des Artikeltexts.
 * Eine Sitzung lang ausblendbar; absichtlich keine Einblendung über dem Footer/Autor.
 */
export default function FloatingZapAd() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const expandButton = useRef<HTMLButtonElement>(null);
  const collapseButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem(STORAGE_KEY) === '1');
    } catch { /* Auch ohne Storage bleibt die Anzeige ein- und ausblendbar. */ }
    let frame = 0;
    const update = () => {
      frame = 0;
      const article = document.getElementById('article-content');
      if (!article) { setIsVisible(false); return; }
      const rect = article.getBoundingClientRect();
      const viewport = window.innerHeight;
      // Am Anfang, bei sehr kurzen Artikeln und sobald das Textende erreicht ist,
      // gibt es keine schwebende Karte. Die feste Anzeige am Textende bleibt verfügbar.
      const show = rect.height > viewport * 1.25 &&
        rect.top <= -(rect.height - viewport) * 0.5 &&
        rect.bottom > viewport * 0.7;
      setIsVisible(show);
      if (!show) setIsExpanded(false);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const article = document.getElementById('article-content');
    const observer = article && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (article && observer) observer.observe(article);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  function dismiss() {
    setDismissed(true);
    setIsExpanded(false);
    try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch { /* optional storage */ }
  }

  function expand() {
    setIsExpanded(true);
    requestAnimationFrame(() => collapseButton.current?.focus({ preventScroll: true }));
  }

  function collapse() {
    setIsExpanded(false);
    requestAnimationFrame(() => expandButton.current?.focus({ preventScroll: true }));
  }

  if (!isVisible || dismissed) return null;

  return (
    <aside
      aria-label="Schwebende Anzeige: ZAP-Hosting"
      data-floating-zap=""
      onKeyDown={(event) => {
        if (event.key === 'Escape' && isExpanded) {
          event.preventDefault();
          collapse();
        }
      }}
      className="fixed z-40 max-w-[calc(100vw-2rem)] [@media(max-height:360px)]:hidden"
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))', right: 'max(1rem, env(safe-area-inset-right))' }}
    >
      <div className={isExpanded ? 'hidden' : 'flex items-stretch border border-line bg-surface shadow-lg'}>
        <button
          ref={expandButton}
          type="button"
          aria-label="Anzeige ZAP-Hosting öffnen"
          aria-expanded={isExpanded}
          aria-controls="floating-zap-panel"
          onClick={expand}
          className="flex min-h-11 items-center gap-2 px-3 text-xs text-muted transition-colors hover:text-fg focus-visible:outline focus-visible:outline-accent"
        >
          <FiServer className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Anzeige <span className="text-fg">ZAP</span></span>
          <span className="hidden text-faint xl:inline">· vServer ab {eur(VSERVER.monthly)} / 30 Tage</span>
        </button>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Schwebende Anzeige für diese Sitzung ausblenden"
          className="flex min-h-11 w-11 shrink-0 items-center justify-center border-l border-line text-muted transition-colors hover:text-fg focus-visible:outline focus-visible:outline-accent"
        >
          <FiX className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div id="floating-zap-panel" className={isExpanded ? 'relative max-h-[calc(100dvh-7rem)] w-72 max-w-full overflow-y-auto border border-line bg-surface p-4 shadow-xl sm:p-5' : 'hidden'}>
        <span className="absolute inset-x-0 top-0 h-px bg-accent" aria-hidden="true" />
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-faint">Anzeige / ZAP</span>
          <div className="flex items-center">
            <button ref={collapseButton} type="button" aria-label="Anzeige einklappen" onClick={collapse} className="flex h-11 w-11 items-center justify-center text-muted hover:text-fg focus-visible:outline focus-visible:outline-accent">
              <FiChevronDown className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Schwebende Anzeige für diese Sitzung ausblenden" onClick={dismiss} className="flex h-11 w-11 items-center justify-center text-muted hover:text-fg focus-visible:outline focus-visible:outline-accent">
              <FiX className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <p className="text-[15px] font-medium text-fg">vServer (Linux oder Windows)</p>
        <p className="mt-2 text-2xl font-medium tracking-[-0.03em] text-fg">
          ab {eur(VSERVER.monthly)}<span className="text-sm font-normal text-faint"> / 30 Tage</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">oder ab {eur(VSERVER.lifetime)} einmalig plus ZapX Pass (ab {eur(PASS_MONTHLY)} / 30 Tage)</p>
        <a
          href="https://zap-hosting.com/vserverhomepage"
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="mt-4 flex min-h-11 items-center justify-center gap-2 bg-fg px-3 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-accent"
        >
          Pakete ansehen <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <Link href="/blog/zap-hosting-lifetime#server-kaufen-oder-mieten-lifetime-rechner" className="mt-2 flex min-h-10 items-center justify-center gap-2 text-sm text-muted hover:text-accent focus-visible:outline focus-visible:outline-accent">
          Miete &amp; Lifetime vergleichen <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-2 text-center font-mono text-[11px] leading-relaxed text-muted">
          Code <span className="text-fg">ZAPX-M26R79</span>: <span className="text-accent">20 %</span> auf berechtigte Mietangebote, nicht Lifetime.
        </p>
      </div>
    </aside>
  );
}
