import Link from 'next/link';
import { FiArrowUpRight, FiPlay } from 'react-icons/fi';

type Recommendation = {
  title: string;
  href: string;
  note: string;
  guide?: { href: string; label: string };
};

// Nur überprüfte Videos von Achim; keine automatisch erzeugten YouTube-IDs.
// Bereits direkt im Artikel eingebettete Videos werden daneben nicht wiederholt.
const recommendations: Record<string, Recommendation> = {
  'hytale-server-mieten': {
    title: 'Hytale-Server auf Linux erstellen',
    href: 'https://www.youtube.com/watch?v=DwAv8a1ceNg',
    note: 'Tutorial vom Januar 2026. Prüfe bei neueren Spielversionen die aktuelle schriftliche Anleitung.',
    guide: { href: '/blog/hytale-server-linux-installieren-debian-ubuntu', label: 'Zur Linux-Anleitung' },
  },
  'palworld-server-mieten': {
    title: 'Einen eigenen Palworld-Server erstellen',
    href: 'https://www.youtube.com/watch?v=TOn8CNF2EVA',
    note: 'Tutorial aus 2024. Preise, Menüs und Installationsschritte können sich inzwischen geändert haben.',
  },
};

export default function ArticleVideoRecommendation({ slug }: { slug: string }) {
  const video = recommendations[slug];
  if (!video) return null;

  return (
    <section aria-labelledby="article-video-title" className="mt-10 border border-line bg-canvas p-5 sm:p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Passendes Video / YouTube</p>
      <div className="mt-4 flex gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-line text-accent" aria-hidden="true">
          <FiPlay className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <h2 id="article-video-title" className="text-lg font-medium text-fg">{video.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">{video.note}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a href={video.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 text-fg hover:text-accent focus-visible:outline focus-visible:outline-accent">
              Video ansehen <FiArrowUpRight aria-hidden="true" />
            </a>
            {video.guide && <Link href={video.guide.href} className="inline-flex min-h-10 items-center gap-2 text-muted hover:text-accent focus-visible:outline focus-visible:outline-accent">{video.guide.label} <FiArrowUpRight aria-hidden="true" /></Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
