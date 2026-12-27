import Head from 'next/head';
import Link from 'next/link';
import { generateNextSeo } from 'next-seo/pages';
import { FiArrowUpRight, FiCpu, FiTrendingUp, FiUsers, FiZap } from 'react-icons/fi';
import { Container, Eyebrow } from '@/components/home/primitives';
import { ogImageUrl } from '@/lib/og-image';
import { jsonLd, SITE_URL, WEBSITE_ID } from '@/lib/schema';

const PATH = '/blog/tools';
const URL = `${SITE_URL}${PATH}`;
const TITLE = 'Server-Rechner & Tools: RAM, Slots und Hosting-Kosten';
const DESCRIPTION =
  'Vier kostenlose Server-Rechner für Gameserver, vServer und Homelab: RAM und Slots planen, Lifetime mit Miete vergleichen und die Stromkosten eines Heimservers berechnen.';

const tools = [
  {
    id: 'ram',
    category: 'Leistungsplanung',
    title: 'Server RAM-Rechner',
    description:
      'Plane die Ausstattung für einen Gameserver oder einen vServer mit Anwendungen wie Docker, WordPress und Datenbanken.',
    input: 'Spiel, Spielerzahl, Mods und Dienste',
    result: 'RAM-Empfehlung, vCPU und Speicherplatz',
    href: '/server-ram-rechner',
    icon: FiCpu,
  },
  {
    id: 'slots',
    category: 'Kapazitätsplanung',
    title: 'Gameserver Slot-Rechner',
    description:
      'Du hast bereits einen Server im Blick? Schätze, wie viele gleichzeitige Spieler mit seinem Arbeitsspeicher möglich sind.',
    input: 'Spiel, verfügbarer RAM und Erweiterungen',
    result: 'Geschätzte gleichzeitige Spielerzahl',
    href: '/server-slot-rechner',
    icon: FiUsers,
  },
  {
    id: 'lifetime',
    category: 'Hosting-Kosten',
    title: 'Lifetime-Rechner',
    description:
      'Vergleiche bei ZAP-Hosting den einmaligen Kauf eines Lifetime-Servers mit der regulären Miete und den laufenden Pass-Kosten.',
    input: 'Serverpaket, Kaufpreis, Miete und ZapX Pass',
    result: 'Kostenverlauf und rechnerischer Break-even',
    href: '/blog/zap-hosting-lifetime#server-kaufen-oder-mieten-lifetime-rechner',
    icon: FiTrendingUp,
  },
  {
    id: 'home',
    category: 'Homelab-Kosten',
    title: 'Heimserver-Kostenrechner',
    description:
      'Rechne durch, ob eigene Hardware zuhause oder ein vergleichbarer Mietserver über die geplante Betriebsdauer günstiger ist.',
    input: 'Anschaffung, Restwert, Watt, Strompreis und Miete',
    result: 'Gesamtkosten, Stromverbrauch und Gleichstand',
    href: '/blog/server-zuhause-oder-mieten#heimserver-stromkosten-und-mietserver-vergleichen-rechner',
    icon: FiZap,
  },
] as const;

const textLink = 'text-fg underline decoration-accent/70 underline-offset-4 transition-colors hover:text-accent';

export default function BlogToolsPage() {
  const ogImage = ogImageUrl({
    title: 'Server-Rechner & Tools',
    subtitle: 'RAM, Slots, Lifetime und Heimserver-Kosten',
    baseUrl: SITE_URL,
  });

  return (
    <>
      <Head>
        {generateNextSeo({
          title: TITLE,
          description: DESCRIPTION,
          canonical: URL,
          robotsProps: {
            maxImagePreview: 'large',
            maxSnippet: -1,
            maxVideoPreview: -1,
          },
          openGraph: {
            type: 'website',
            url: URL,
            title: TITLE,
            description: DESCRIPTION,
            images: [{ url: ogImage, width: 1200, height: 630, alt: TITLE, type: 'image/png' }],
            siteName: 'Achim Sommer Blog',
          },
        })}
      </Head>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': URL,
            url: URL,
            name: TITLE,
            description: DESCRIPTION,
            inLanguage: 'de-DE',
            isPartOf: { '@id': WEBSITE_ID },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: tools.map((tool, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: tool.title,
                url: `${SITE_URL}${tool.href}`,
              })),
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Startseite', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
              { '@type': 'ListItem', position: 3, name: 'Rechner & Tools', item: URL },
            ],
          }),
        }}
      />

      <main>
        <header className="border-b border-line">
          <Container className="pb-12 pt-28 sm:pb-16 sm:pt-36">
            <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              <Link href="/" className="transition-colors hover:text-fg">Startseite</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="transition-colors hover:text-fg">Blog</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Rechner &amp; Tools</span>
            </nav>
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
              <div>
                <Eyebrow>Werkzeugkasten / Serverplanung</Eyebrow>
                <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-fg">
                  Rechner &amp; Tools<span className="text-accent">.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                  Wie viel Leistung brauchst du? Und was kostet sie langfristig? Vier interaktive Rechner helfen dir, einen
                  Gameserver, vServer oder Heimserver passend zu deinem Projekt zu planen, bevor du Geld ausgibst.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3 border-l border-accent pl-5 py-2 sm:pl-7">
                <span className="text-5xl font-medium leading-none tracking-[-0.05em] text-fg">04<span className="text-accent">.</span></span>
                <div className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                  Interaktive Rechner<br />
                  Kostenlos · ohne Anmeldung
                </div>
              </div>
            </div>
          </Container>
        </header>

        <Container className="py-12 sm:py-16">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-2xl font-medium tracking-[-0.025em] text-fg sm:text-3xl">Wähle deinen Rechner</h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">01–04 / Kostenlos nutzbar</p>
          </div>
          <ul className="mt-7 grid gap-4 md:grid-cols-2 sm:gap-5">
            {tools.map((tool, index) => {
              const Icon = tool.icon;
              return (
                <li key={tool.id} className="min-w-0">
                  <Link
                    href={tool.href}
                    aria-labelledby={`tool-${tool.id}`}
                    className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface p-5 transition-colors duration-200 hover:border-accent/60 hover:bg-[#141210] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-7"
                  >
                    <span className="absolute left-0 top-0 h-px w-14 bg-accent transition-[width] duration-300 motion-reduce:transition-none group-hover:w-full" aria-hidden="true" />
                    <div className="flex items-start justify-between gap-4">
                      <div className="inline-flex items-center gap-3 border border-accent/30 bg-accent/5 p-3 text-accent">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">{String(index + 1).padStart(2, '0')} / {tool.category}</span>
                    </div>
                    <h3 id={`tool-${tool.id}`} className="mt-5 text-2xl font-medium tracking-[-0.03em] text-fg transition-colors group-hover:text-accent sm:text-[1.75rem]">
                      {tool.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{tool.description}</p>
                    <dl className="mt-6 border-y border-line py-3 text-sm leading-relaxed">
                      <div className="grid gap-1 py-1.5 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-3">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint sm:pt-1">Eingabe</dt>
                        <dd className="text-muted">{tool.input}</dd>
                      </div>
                      <div className="grid gap-1 py-1.5 sm:grid-cols-[76px_minmax(0,1fr)] sm:gap-3">
                        <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint sm:pt-1">Ergebnis</dt>
                        <dd className="text-fg">{tool.result}</dd>
                      </div>
                    </dl>
                    <div className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                      Rechner öffnen <FiArrowUpRight className="h-4 w-4 transition-transform motion-reduce:transition-none group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          <section aria-labelledby="plan-heading" className="mt-16 border-t border-line pt-10 sm:mt-20 sm:pt-12">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
              <div>
                <Eyebrow>So gehst du vor</Eyebrow>
                <h2 id="plan-heading" className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-[-0.03em] text-fg sm:text-4xl">
                  Erst die Leistung.<br />Dann die Kosten.
                </h2>
              </div>
              <div className="space-y-5 leading-relaxed text-muted">
                <p>
                  Steht die Spielerzahl fest, beginne mit dem RAM-Rechner. Hast du bereits ein Paket im Blick, prüfe mit dem
                  Slot-Rechner, ob es für die erwartete Gruppe reicht. CPU-Leistung, Spielstand und Mods können die
                  tatsächliche Kapazität begrenzen. Plane Reserve ein und überprüfe den Verbrauch unter realer Last.
                </p>
                <p>
                  Vergleiche anschließend Angebote mit ähnlicher Leistung. Der Lifetime-Rechner prüft Kauf und Miete
                  beim selben Hoster; der Heimserver-Rechner vergleicht eigene Hardware mit einem Mietserver. Preise,
                  Betriebskosten und angenommene Nutzungsdauer solltest du vor deiner Entscheidung aktualisieren.
                </p>
                <p className="border-l border-accent pl-4 text-sm">
                  Die Ergebnisse sind Richtwerte, keine Leistungs- oder Preisgarantie. Die Annahmen und Grenzen der jeweiligen
                  Modelle findest du direkt beim Rechner.
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="read-heading" className="mt-12 border-t border-line pt-9 sm:mt-16">
            <h2 id="read-heading" className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Vertiefende Anleitungen</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { title: 'Wie viel RAM braucht mein Server?', href: '/blog/wie-viel-ram-braucht-mein-server' },
                { title: 'vServer oder Dedicated Server?', href: '/blog/vserver-vs-dedicated-server' },
                { title: 'Mehrere Gameserver auf einem vServer betreiben', href: '/blog/mehrere-gameserver-auf-einem-vserver' },
              ].map((article) => (
                <li key={article.href} className="min-w-0">
                  <Link href={article.href} className="group flex h-full items-start justify-between gap-4 border border-line p-4 text-sm leading-relaxed text-fg transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    {article.title}
                    <FiArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-faint group-hover:text-accent" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted">
              <Link href="/blog" className={textLink}>Alle Artikel im Blog entdecken</Link>
            </p>
          </section>
        </Container>
      </main>
    </>
  );
}
