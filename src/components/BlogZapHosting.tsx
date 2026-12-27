import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';

import { eur, findProduct, PASS_MONTHLY } from '@/data/hosting-prices';

const ZAP_VSERVER_URL = 'https://zap-hosting.com/vserverhomepage';
const VSERVER = findProduct('vserver')!;

const PLANS = [
  { name: 'Miete', price: `ab ${eur(VSERVER.monthly)}`, unit: 'je 30 Tage', cta: 'Mietangebote ansehen', note: 'Flexibler Einstieg für neue Projekte.' },
  { name: 'Lifetime', price: `ab ${eur(VSERVER.lifetime)}`, unit: 'einmalig', cta: 'Lifetime-Angebote ansehen', note: `Plus aktiver ZapX Pass (ab ${eur(PASS_MONTHLY)} je 30 Tage).` },
];

const FEATURES = ['DDoS-Schutz', 'Root-Zugriff', 'Linux oder Windows', 'Support'];

export default function BlogZapHosting() {
  return (
    <aside className="not-article mt-12 border border-line bg-surface" aria-label="Anzeige: ZAP-Hosting">
      <div className="flex flex-wrap items-start justify-between gap-6 border-b border-line p-5 sm:p-7">
        <div className="max-w-md">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            Empfehlung <span className="text-[#4a4946]">/</span> Anzeige
          </p>
          <p className="mt-2 text-2xl font-medium tracking-[-0.02em] text-fg">Eigenen vServer starten</p>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">
            Für eigene Apps, Webprojekte oder Serverdienste. Vergleiche Miete und Lifetime passend zur Nutzungsdauer.
          </p>
        </div>
        <Image src="/img/zap-hosting-logo.png" alt="ZAP-Hosting" width={2574} height={1022} sizes="120px" className="h-9 w-auto opacity-90" />
      </div>

      <ul className="flex flex-wrap gap-x-6 gap-y-2 border-b border-line px-5 py-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:px-7">
        {FEATURES.map((f) => (
          <li key={f} className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <div className="grid sm:grid-cols-2">
        {PLANS.map((plan, index) => (
          <div key={plan.name} className={`flex min-w-0 flex-col gap-1 p-5 sm:p-7 ${index === 0 ? 'border-b border-line sm:border-b-0 sm:border-r' : 'bg-[#141312]'}`}>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{plan.name}</p>
            <p className="mt-2 text-3xl font-medium tracking-[-0.03em] text-fg">{plan.price}</p>
            <p className="text-sm text-faint">{plan.unit}</p>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{plan.note}</p>
            <a
              href={ZAP_VSERVER_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="group mt-auto inline-flex min-h-12 items-center justify-center gap-2 border border-line bg-fg px-4 py-3 text-center text-sm font-medium text-canvas transition-colors duration-200 hover:bg-accent focus-visible:outline focus-visible:outline-accent"
            >
              {plan.cta}
              <FiArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-line px-5 py-4 sm:px-7">
        <Link href="/blog/zap-hosting-lifetime#server-kaufen-oder-mieten-lifetime-rechner" className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent focus-visible:outline focus-visible:outline-accent">
          Zum Lifetime-Kostenrechner <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="font-mono text-xs leading-relaxed text-muted">
          Code <span className="tracking-[0.1em] text-fg">ZAPX-M26R79</span> für <span className="text-accent">20 %</span> Rabatt auf berechtigte Mietangebote, nicht Lifetime.
        </p>
      </div>
    </aside>
  );
}
