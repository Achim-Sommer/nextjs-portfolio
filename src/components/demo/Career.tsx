'use client';
import { usePortfolioLocale } from './locale';
import { useEffect, useRef, useState } from 'react';
import { careerEnglish } from './career-en';
import { careerStations, education, type CareerStation } from '@/data/career';
import { Section, SectionHeading } from '../home/primitives';
import { FiArrowUpRight } from 'react-icons/fi';
const study: CareerStation = {
  id: 'fom',
  company: education.institution,
  companyFull: 'FOM Hochschule Köln',
  role: 'Wirtschaftsinformatik',
  period: 'Studienbeginn 2023 · Bachelorarbeit eingereicht',
  location: 'Köln',
  employment: 'Berufsbegleitend',
  highlights: [
    'Mit BPMN habe ich modelliert, wie sich Zugriffsrechte bei Eintritt, Stellenwechsel und Austritt in Active Directory und Entra ID ändern.',
    'Für den internen IT-Service einer Logistikgruppe habe ich untersucht, welche ITIL-4-Praktiken sich im Alltag einsetzen lassen.',
    'Nach der Übernahme von VMware durch Broadcom habe ich Open-Source-Alternativen für den Unternehmenseinsatz untersucht.',
    'In meiner Bachelorarbeit habe ich mich damit beschäftigt, wie Unternehmen den Einsatz nicht freigegebener KI-Tools steuern können.',
  ],
  tech: [],
  accent: education.accent,
};
const rowsDe = [...careerStations.slice(0, 4), study, careerStations[4]];
const rowsEn = rowsDe.map((row) => ({ ...row, ...careerEnglish[row.id] }));
const colors = ['#ffaf3d', '#9690ff', '#ff862d', '#ff385f', '#02c7b2', '#ff6a2b'];
const logos = [
  'https://avatars.githubusercontent.com/u/113380580?s=200&v=4',
  'https://schumacher.ac/favicon.ico',
  'https://roos-it.de/favicon.ico',
  'https://www.johanniter.de/favicon.ico',
  '/img/fom-hochschule.png',
  '/icons/icon-128x128.png',
];
const tracks = ['#ff702e', '#f3eee4', '#02c7b2'];
const lane = [0, 0, 0, 0, 2, 1];
function Pass({ index, row }: { index: number; row: CareerStation }) {
  const { t } = usePortfolioLocale();
  return (
    <div className="badgeDock" aria-hidden="true" style={{ '--brand': colors[index] } as React.CSSProperties}>
      <div className="strapAS" />
      <div className="hookAS" />
      <div className="passFrame" key={row.id}>
        <div className="passFront">
          <div className="passBrand">
            <img
              className="orgMark"
              src={logos[index]}
              alt=""
              width="32"
              height="32"
              referrerPolicy="no-referrer"
              decoding="async"
              onLoad={(e) => e.currentTarget.classList.add('loaded')}
              onError={(e) => (e.currentTarget.hidden = true)}
            />
            {row.company}
          </div>
          <img className="portrait" alt="" width="90" height="90" src="/img/badge-photo.jpg" />
          <div className="passInfo">
            <strong>Achim Sommer</strong>
            <span>{row.role}</span>
            <small>{row.id === 'fom' ? t('Bachelorarbeit eingereicht', 'Bachelor’s thesis submitted') : row.period}</small>
          </div>
          <div className="barsAS" />
        </div>
        <div className="passBack">
          AS<span>.</span>
        </div>
      </div>
    </div>
  );
}
export default function Career() {
  const { t, locale } = usePortfolioLocale();
  const rows = locale === 'de' ? rowsDe : rowsEn;
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = ref.current!,
      entries = Array.from(el.querySelectorAll('li.stationAS')) as HTMLElement[];
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0,
      points: number[] = [],
      last = -1;
    function paint() {
      frame = 0;
      const y =
        (innerWidth <= 800 ? Math.max(238, innerHeight * 0.44) : innerHeight * 0.44) -
        el.getBoundingClientRect().top;
      let current = 0;
      points.forEach((v, i) => {
        if (y >= v - 10) current = i;
      });
      if (last !== current) {
        last = current;
        setActive(current);
      }
      el.style.setProperty(
        '--draw',
        motion.matches ? '100%' : Math.min(points[5] + 12, Math.max(points[0] + 8, y + 12)) + 'px',
      );
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      points = entries.map((e) => e.offsetTop + 35);
      const commands = [
        'M9 ' + points[0] + ' V' + points[3] + ' c0 26 18 19 18 47',
        'M27 ' + points[0] + ' V' + points[5],
        'M45 ' + points[0] + ' V' + points[4] + ' c0 24 -18 18 -18 42',
      ];
      el.querySelectorAll('path').forEach((p, i) => p.setAttribute('d', commands[i % 3]));
      el.querySelectorAll('circle').forEach((p, i) => p.setAttribute('cy', String(points[i % 6])));
      queue();
    }
    const ro = new ResizeObserver(measure);
    entries.forEach((e) => ro.observe(e));
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        window.addEventListener('scroll', queue, { passive: true });
        measure();
      } else window.removeEventListener('scroll', queue);
    });
    io.observe(el);
    motion.addEventListener('change', queue);
    measure();
    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', queue);
      motion.removeEventListener('change', queue);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <Section id="erfahrung">
      <SectionHeading index="03" label={t("Werdegang", "Experience")} title={t("Von der Systemadministration zur IT-Leitung.", "From system administration to leading IT.")}>
        <p>
          {t("Mein Weg in die IT begann 2018 mit eigenen Softwareprojekten. Über die Systemadministration und SAP-Entwicklung führte er mich schließlich in die IT-Leitung. Parallel dazu habe ich ab 2023 berufsbegleitend Wirtschaftsinformatik an der FOM studiert.", "I started in IT in 2018 with my own software projects. I went from system administration and SAP development to leading an IT team. In 2023, I began studying Business Information Systems part-time at FOM alongside my job.")}
        </p>
      </SectionHeading>
      <div className="journeyAS">
        <Pass index={active} row={rows[active]} />
        <div className="min-w-0">
          <div className="trackLegend">
            {[t('Beruf', 'Employment'), t('Selbstständig', 'Self-employment'), t('Studium', 'Education')].map((t, i) => (
              <span key={t}>
                <i style={{ background: tracks[i] }} />
                {t}
              </span>
            ))}
          </div>
          <ol ref={ref} className="historyAS">
            {[0, 1].map((n) => (
              <svg key={n} className={'routesAS r' + n} aria-hidden="true">
                {tracks.map((c) => (
                  <path key={c} stroke={c} fill="none" strokeWidth="2" />
                ))}
                {rows.map((r, i) => (
                  <circle
                    key={r.id}
                    cx={9 + lane[i] * 18}
                    r={active === i ? 6 : 4}
                    fill={active === i ? tracks[lane[i]] : '#101010'}
                    stroke={tracks[lane[i]]}
                    strokeWidth="2"
                  />
                ))}
              </svg>
            ))}
            {rows.map((r, i) => (
              <li className="stationAS" id={r.id} key={r.id} aria-current={active === i ? 'step' : undefined}>
                <div className="periodAS">{r.period}</div>
                <h3>{r.role}</h3>
                {r.companyUrl ? (
                  <a
                    className="hover:text-accent"
                    href={r.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {r.companyFull} <FiArrowUpRight className="inline" />
                  </a>
                ) : (
                  <p>{r.companyFull}</p>
                )}
                <p className="mt-1 text-sm text-muted">
                  {[r.location, r.workMode, r.employment].filter(Boolean).join(' · ')}
                </p>
                {r.tech.length > 0 && (
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted">{r.tech.join(' / ')}</p>
                )}
                <div className="duties">
                  <h4>{r.id === 'fom' ? t('Schwerpunkte im Studium', 'Areas of study') : t('Aufgaben', 'Responsibilities')}</h4>
                  <ul>
                    {r.highlights.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {r.note && <p className="mt-4 text-sm text-muted">{r.note}</p>}
                </div>
                {r.id === 'fom' && (
                  <a className="mt-5 inline-block text-sm text-accent" href="#studium">
                    {t("Module und Studienarbeiten ansehen ↓", "View modules and papers ↓")}
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
