'use client';

import { usePortfolioLocale } from './locale';
import { Eyebrow, Reveal, Section } from '../home/primitives';
import LanyardBadge from '../home/badge/LanyardBadge';

const focusEn = ['Infrastructure and networking', 'Identity and security', 'Modern workplace', 'Software development'];
const FOCUS = [
  {
    title: 'Infrastruktur und Netzwerk',
    text: 'Server, Virtualisierung, Netzwerke und Backups, die zuverlässig laufen und mit dem Unternehmen mitwachsen.',
    tools: ['Hyper-V', 'Docker', 'Linux', 'Switching', 'Backup'],
  },
  {
    title: 'Identität und Security',
    text: 'Zugriffe sauber regeln, Angriffsflächen klein halten und Standards einführen, die im Alltag auch gelebt werden.',
    tools: ['Entra ID', 'Active Directory', 'MFA', 'Patch-Management', 'PingCastle'],
  },
  {
    title: 'Moderner Arbeitsplatz',
    text: 'Geräte, Tools und Abläufe, mit denen Teams gerne arbeiten: vom ersten Arbeitstag bis zur Rückgabe des Laptops.',
    tools: ['Microsoft 365', 'Atlassian', 'NinjaOne', 'MDM', 'macOS', 'Windows'],
  },
  {
    title: 'Softwareentwicklung',
    text: 'Web-Apps, Automatisierungen und Integrationen. Was sich wiederholt, wird ein Skript.',
    tools: ['Next.js', 'React', 'TypeScript', 'Python', 'PowerShell', 'Graph API'],
  },
];

export default function AboutMe() {
  const { t, locale } = usePortfolioLocale();
  return (
    <Section id="about-me">
      {/*
        Raster ab lg: links Nummer und Ausweis (läuft beim Scrollen mit),
        rechts Text und Schwerpunkte. Auf dem Handy der Reihe nach:
        Nummer, Text, Ausweis, Schwerpunkte.
      */}
      <div data-badge-bounds className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
        <Reveal className="lg:col-span-4 lg:row-start-1 lg:pt-3">
          <Eyebrow index="01">{t("Profil", "Profile")}</Eyebrow>
        </Reveal>

        <Reveal className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          <h2 className="max-w-3xl text-[2rem] font-medium leading-[1.08] tracking-[-0.03em] text-fg sm:text-5xl">
            {t("Ich sorge dafür, dass IT im Hintergrund einfach funktioniert.", "I make sure IT just works behind the scenes.")}
          </h2>
          <div className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            <p>
              {t("Als Head of IT bei der amber Tech GmbH verantworte ich die interne IT eines wachsenden KI-Startups: Microsoft 365 und Entra ID, Geräteverwaltung, Security-Standards und Backups. Davor habe ich die IT der Schumacher Gruppe geleitet, SAP-Anwendungen entwickelt und bei den Johannitern Netzwerke und Arbeitsplätze betreut.", "As Head of IT at amber Tech GmbH, I’m responsible for internal IT at a growing AI startup: Microsoft 365 and Entra ID, device management, security standards and backups. Before that, I led IT at Schumacher Gruppe, built SAP applications and managed networks and workstations at Johanniter.")}
            </p>
            <p className="mt-5">
              {t("Programmiert habe ich schon vorher. Seit 2018 entwickle ich Webanwendungen und Gaming-Projekte, heute vor allem mit Next.js und TypeScript.", "I started coding before any of that. Since 2018, I’ve been building web applications and gaming projects, now mainly with Next.js and TypeScript.")}
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-4 lg:row-span-2 lg:row-start-2">
          {/* Etwas breiter als die Spalte (in Rand und Zwischenraum), damit die Karte Platz zum Schwingen hat */}
          <LanyardBadge locale={locale} className="-mx-5 h-[355px] sm:-mx-8 sm:h-[520px] lg:sticky lg:top-20 lg:-ml-8 lg:-mr-10 lg:mt-6 lg:h-[min(620px,calc(100svh-7rem))]" />
        </div>

        <div className="lg:col-span-8 lg:col-start-5 lg:row-start-3 lg:mt-10">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">{t("Schwerpunkte", "Areas of focus")}</p>
          </Reveal>
          <ol className="mt-6">
            {FOCUS.map((item, i) => (
              <li key={item.title} className="border-t border-line last:border-b">
                <Reveal delay={i * 0.05} className="grid gap-3 py-4 sm:grid-cols-8 sm:gap-6">
                  <div className="flex gap-4 sm:col-span-3">
                    <span className="pt-1 font-mono text-[11px] text-accent">0{i + 1}</span>
                    <h3 className="text-lg font-medium tracking-[-0.01em] text-fg">{locale === 'de' ? item.title : focusEn[i]}</h3>
                  </div>
                  <div className="pl-8 sm:col-span-5 sm:pl-0">
                    <p className="mt-3 font-mono text-xs leading-relaxed text-faint">
                      {item.tools.map((tool) => tool === 'Patch-Management' ? t(tool, 'Patch management') : tool).join(' / ')}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
