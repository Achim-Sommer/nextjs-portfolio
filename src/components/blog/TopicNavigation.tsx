import Link from 'next/link';
import { FiArrowUpRight, FiBox, FiCode, FiCpu, FiServer, FiShield } from 'react-icons/fi';
import type { IconType } from 'react-icons';

export type BlogTopic = { name: string; slug: string; count: number };

const coreTopics: Record<string, {
  icon: IconType;
  summary: string;
  starterIntro: string;
  starters: { slug: string; label: string }[];
}> = {
  gameserver: {
    icon: FiBox,
    summary: 'Eigene Spielwelten, RAM-Bedarf und Hosting-Kosten.',
    starterIntro: 'Erst die Leistung abschätzen, dann das passende Hosting wählen und eigene Spielwelten betreiben.',
    starters: [
      { slug: 'wie-viel-ram-braucht-mein-server', label: '01 / Leistung planen' },
      { slug: 'mehrere-gameserver-auf-einem-vserver', label: '02 / Selbst hosten' },
      { slug: 'zap-hosting-lifetime', label: '03 / Kosten vergleichen' },
    ],
  },
  'self-hosting': {
    icon: FiServer,
    summary: 'Eigene Server, Docker-Apps und Dienste im Betrieb.',
    starterIntro: 'Vom Standort des eigenen Servers über den ersten Container bis zur zuverlässigen Überwachung.',
    starters: [
      { slug: 'server-zuhause-oder-mieten', label: '01 / Kosten planen' },
      { slug: 'portainer-installation-linux-docker-management', label: '02 / Container verwalten' },
      { slug: 'uptime-kuma-installieren', label: '03 / Betrieb überwachen' },
    ],
  },
  ki: {
    icon: FiCpu,
    summary: 'KI-Werkzeuge für Entwickler und praktische Workflows.',
    starterIntro: 'Welche Werkzeuge eignen sich wofür und wie lässt sich KI sinnvoll in den eigenen Entwicklungsalltag integrieren?',
    starters: [
      { slug: 'ki-tools-entwickler-produktivitaet', label: '01 / Werkzeuge einordnen' },
      { slug: 'ki-in-der-webentwicklung-wie-entwickler-von-ki-tools-profitieren-koennen', label: '02 / Nutzen verstehen' },
      { slug: 'roo-cline-vscode-extension', label: '03 / Direkt ausprobieren' },
    ],
  },
  'it-sicherheit': {
    icon: FiShield,
    summary: 'Identitäten, Server, Endgeräte und Daten schützen.',
    starterIntro: 'Mit den Grundlagen für einen sicheren Server beginnen und danach die Microsoft-365-Umgebung sowie Backups absichern.',
    starters: [
      { slug: 'linux-vserver-absichern', label: '01 / Server härten' },
      { slug: 'microsoft-365-tenant-absichern', label: '02 / Identitäten schützen' },
      { slug: 'backup-strategie-mittelstand', label: '03 / Daten sichern' },
    ],
  },
  webentwicklung: {
    icon: FiCode,
    summary: 'Next.js, React, SEO und moderne Web-Anwendungen.',
    starterIntro: 'Von der Framework-Auswahl über die Umsetzung bis zur Auffindbarkeit der eigenen Website.',
    starters: [
      { slug: 'nextjs-vs-react', label: '01 / Framework auswählen' },
      { slug: 'progressive-web-apps-pwa-mit-nextjs-schritt-fuer-schritt-anleitung', label: '02 / App erweitern' },
      { slug: 'nextjs-seo', label: '03 / Sichtbarkeit verbessern' },
    ],
  },
};

export function getTopicDesign(slug: string) {
  return coreTopics[slug];
}

export default function TopicNavigation({ topics, active }: { topics: BlogTopic[]; active?: string }) {
  const spotlight = Object.keys(coreTopics).flatMap((slug) => {
    const topic = topics.find((item) => item.slug === slug);
    return topic ? [topic] : [];
  });
  const other = topics.filter((topic) => !coreTopics[topic.slug]);

  return (
    <nav aria-label="Blog-Themen">
      {spotlight.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {spotlight.map((topic, index) => {
            const design = coreTopics[topic.slug];
            const Icon = design.icon;
            const selected = active === topic.slug;
            return (
              <li key={topic.slug} className="flex min-w-0">
                <Link
                  href={`/blog/tag/${topic.slug}`}
                  aria-current={selected ? 'page' : undefined}
                  className={`group relative flex w-full flex-col overflow-hidden border bg-surface p-4 outline-none transition-colors hover:border-accent focus-visible:ring-2 focus-visible:ring-accent sm:p-5 ${selected ? 'border-accent' : 'border-line'}`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <Icon className="h-6 w-6 text-accent" aria-hidden="true" />
                    <span className="font-mono text-[10px] tracking-wide text-faint">0{index + 1}</span>
                  </span>
                  <span className="mt-4 text-[1.14rem] font-medium leading-tight tracking-tight text-fg">{topic.name}</span>
                  <span className="mb-5 mt-2 flex-1 text-[14px] leading-relaxed text-muted">{design.summary}</span>
                  <span className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-3 font-mono text-[11px] text-faint">
                    {topic.count} Artikel
                    <FiArrowUpRight className="h-4 w-4 text-accent transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {other.length > 0 && (
        <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">Weitere Themen</span>
          <ul className="flex flex-wrap gap-2">
            {other.map((topic) => (
              <li key={topic.slug}>
                <Link
                  href={`/blog/tag/${topic.slug}`}
                  aria-current={active === topic.slug ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-accent hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${active === topic.slug ? 'border-accent text-fg' : 'border-line'}`}
                >
                  {topic.name}
                  <span className="text-faint">{topic.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
