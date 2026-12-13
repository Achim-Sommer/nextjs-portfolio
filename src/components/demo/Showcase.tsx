'use client';
import dynamic from 'next/dynamic';
const Board = dynamic(() => import('./Board'), { ssr: false });
import { FiArrowUpRight } from 'react-icons/fi';
import { Section, SectionHeading } from '../home/primitives';

const btn = 'inline-block mt-7 text-sm border-b border-accent pb-1 hover:text-accent';
export function Projects() {
  return (
    <Section id="github-section">
      <SectionHeading index="02" label="Projekte" title="Was nach Feierabend entsteht." />
      <div id="aktivitaet" className="scroll-mt-24 mt-10 lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4 mb-4">
          <h3 className="text-xl">GitHub &amp; GitLab</h3>
          <p className="text-sm text-muted mt-2">Letzte 365 Tage · Stand 13.12.2026</p>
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
  return (
    <Section id="tools">
      <SectionHeading index="06" label="Tools" title="Server planen." />
      <div className="mt-10 grid sm:grid-cols-2 gap-3">
        {[
          ['RAM-Rechner', 'Speicherbedarf ermitteln', '/server-ram-rechner'],
          ['Slot-Rechner', 'Spielerzahl abschätzen', '/server-slot-rechner'],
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
