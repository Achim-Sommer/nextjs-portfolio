'use client';
import { usePortfolioLocale } from './locale';
import dynamic from 'next/dynamic';
const Board = dynamic(() => import('./Board'), { ssr: false });
import { FiArrowUpRight } from 'react-icons/fi';
import { Section, SectionHeading } from '../home/primitives';

const btn = 'inline-block mt-7 text-sm border-b border-accent pb-1 hover:text-accent';
export function Projects() {
  const { t } = usePortfolioLocale();
  return (
    <Section id="github-section">
      <SectionHeading index="02" label={t("Projekte", "Projects")} title={t("Was nach Feierabend entsteht.", "What I build after hours.")} />
      <div id="aktivitaet" className="scroll-mt-24 mt-10 lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4 mb-4">
          <h3 className="text-xl">GitHub &amp; GitLab</h3>
          <p className="text-sm text-muted mt-2">{t("Letzte 365 Tage · Stand 13.12.2026", "Last 365 days · As of 13 Dec 2026")}</p>
        </div>
        <div className="lg:col-span-8 min-w-0 min-h-[165px]">
          <Board />
        </div>
      </div>
      <div className="flex gap-6 lg:ml-[34.5%]">
        <a href="https://github.com/Achim-Sommer" className={btn}>
          GitHub <FiArrowUpRight className="inline" />
        </a>
        <a href="https://gitlab.com/AchimSommer" className={btn}>
          GitLab <FiArrowUpRight className="inline" />
        </a>
      </div>
    </Section>
  );
}
export function Tools() {
  const { t } = usePortfolioLocale();
  return (
    <Section id="tools">
      <SectionHeading index="06" label="Tools" title={t("Server planen.", "Plan your server.")} />
      <div className="mt-10 grid sm:grid-cols-2 gap-3">
        {[
          [t('RAM-Rechner', 'RAM calculator'), t('Speicherbedarf ermitteln', 'Estimate your memory needs'), '/server-ram-rechner'],
          [t('Slot-Rechner', 'Slot calculator'), t('Spielerzahl abschätzen', 'Estimate your player slots'), '/server-slot-rechner'],
        ].map(([title, desc, url]) => (
          <a key={url} href={url} className="border border-line p-6 hover:border-accent">
            <span className="float-right text-accent">
              <FiArrowUpRight />
            </span>
            <span className="text-xl">{title}</span>
            <p className="mt-2 text-sm text-muted">{desc}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
