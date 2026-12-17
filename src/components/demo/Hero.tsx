import { usePortfolioLocale } from './locale';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import NetworkDiagram from './NetworkDiagram';
import { Container } from '../home/primitives';

const FACTS = [
  { term: 'Aktuell', value: 'Head of IT bei amber Tech' },
  { term: 'Standort', value: 'Aachen, hybrid' },
  { term: 'Studium', value: 'Wirtschaftsinformatik, FOM' },
  { term: 'Entwicklung', value: 'Web und Tools seit 2018' },
];

/** Trennlinien: auf dem Handy 2 × 2, ab lg eine Zeile mit vier Spalten */
const FACT_CELL = [
  '',
  'border-l pl-4 lg:pl-6',
  'border-t lg:border-l lg:border-t-0 lg:pl-6',
  'border-l border-t pl-4 lg:border-t-0 lg:pl-6',
];

/** Verzögerung für die gestaffelte Einblendung (reines CSS, kein JS nötig) */
const rise = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  const { t, locale } = usePortfolioLocale();
  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <Container className="hero-layout grid items-center gap-y-5 pb-8 pt-8 sm:pt-20 lg:min-h-[calc(100svh-4rem-7rem)] lg:grid-cols-12 lg:gap-x-10 lg:pb-10 lg:pt-10">
        <div className="hero-copy relative z-10 lg:col-span-6 xl:col-span-5">
          <p
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted motion-safe:animate-rise sm:tracking-[0.16em]"
            style={rise(0)}
          >
            <span className="h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
            {t("Infrastruktur · Security · Entwicklung", "Infrastructure · Security · Development")}
          </p>

          <h1 className="mt-7 text-[clamp(3.4rem,9vw,7.25rem)] font-medium leading-[0.9] tracking-[-0.055em] text-fg">
            Achim
            <br />
            Sommer<span className="text-accent">.</span>
          </h1>
          <p className="hero-role mt-7 text-xl sm:text-2xl tracking-tight text-fg">
            Head of IT <span className="text-accent">&amp;</span> Software Developer
          </p>
          <p className="hero-intro mt-4 max-w-[29rem] text-base sm:text-lg leading-relaxed text-muted">
            {t("Ich leite die IT eines KI-Startups in Aachen. Seit 2018 entwickle ich außerdem Web-Apps, Spiele und Tools für den Serverbetrieb.", "I lead IT at an AI startup in Aachen. Since 2018, I’ve also been building web apps, games and tools for running servers.")}
          </p>
          <div className="hero-actions mt-7 flex flex-wrap gap-2 motion-safe:animate-rise" style={rise(220)}>
            <Link
              href="#kontakt"
              className="group inline-flex flex-1 sm:flex-none justify-center items-center gap-2 bg-fg px-2 py-3 text-sm font-medium text-canvas transition-colors duration-200 hover:bg-accent sm:px-5"
            >
              {t("Kontakt", "Contact")}
              <FiArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#github-section"
              className="inline-flex flex-1 sm:flex-none justify-center items-center border border-[#2e2e2c] px-2 py-3 text-sm text-fg transition-colors duration-200 hover:border-fg sm:px-5"
            >
              {t("Projekte ansehen", "View projects")}
            </Link>
          </div>
        </div>

        <div
          className="relative isolate motion-safe:animate-rise lg:col-span-6 xl:col-span-7"
          style={rise(160)}
        >
          {/* Weicher Lichtschein hinter dem Netzwerk, als würde der Serverraum glühen */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-[-12%] -z-10">
            <div
              className="absolute inset-0 "
              style={{
                background:
                  'radial-gradient(closest-side at 58% 52%, rgba(255,106,43,0.22), rgba(255,106,43,0.07) 45%, transparent 75%)',
                filter: 'blur(30px)',
              }}
            />
          </div>
          <NetworkDiagram />
        </div>
      </Container>

      <Container>
        <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {(locale === 'de' ? FACTS : [
              { term: 'Current role', value: 'Head of IT at amber Tech' },
              { term: 'Location', value: 'Aachen, hybrid' },
              { term: 'Education', value: 'Business Information Systems, FOM' },
              { term: 'Development', value: 'Web apps and tools since 2018' },
            ]).map((fact, i) => (
            <div key={fact.term} className={`border-line py-5 pr-4 sm:py-6 ${FACT_CELL[i]}`}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{fact.term}</dt>
              <dd className="mt-2 text-sm text-fg sm:text-[15px]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
