import { useEffect, useState, type MouseEvent } from 'react';
import { FiChevronDown, FiList } from 'react-icons/fi';
import type { ArticleHeading } from '../../lib/mdx-cache';

type Props = {
  headings: ArticleHeading[];
  mobile?: boolean;
};

/**
 * Serverseitig erzeugte Sprunglinks verwenden die IDs aus dem kompilierten MDX.
 * Native Fragment-Navigation behält Browser-History und direkte Linkbarkeit bei.
 */
export const TableOfContents = ({ headings, mobile = false }: Props) => {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (mobile || headings.length === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // Letzte Überschrift oberhalb der Leselinie, auch beim Rückwärtsscrollen.
      let current = '';
      for (const { id } of headings) {
        const heading = document.getElementById(id);
        if (heading && heading.getBoundingClientRect().top <= 120) current = id;
      }
      setActiveId((previous) => previous === current ? previous : current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    const article = document.getElementById('article-content');
    const observer = article && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(schedule) : null;
    if (article && observer) observer.observe(article);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer?.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings, mobile]);

  if (headings.length === 0) return null;

  function handleClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // Der native Link führt die eigentliche Navigation aus. Das Ziel ist auch per Tastatur fokussierbar.
    const element = document.getElementById(id);
    if (element && !element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
    if (mobile) {
      const details = event.currentTarget.closest('details');
      if (details) details.open = false;
    }
  }

  const links = (
    <ul className="space-y-1.5 border-l border-line">
      {headings.map((heading) => (
        <li key={heading.id}>
          <a
            href={`#${encodeURIComponent(heading.id)}`}
            onClick={(event) => handleClick(event, heading.id)}
            aria-current={!mobile && activeId === heading.id ? 'location' : undefined}
            className={`-ml-px block break-words border-l pr-2 transition-colors focus-visible:outline focus-visible:outline-accent ${mobile ? 'py-2 text-sm leading-snug' : 'py-1 text-[13px] leading-snug'} ${heading.level === 3 ? 'pl-7' : 'pl-4'} ${!mobile && activeId === heading.id ? 'border-accent text-fg' : 'border-transparent text-muted hover:text-fg'}`}
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ul>
  );

  if (mobile) {
    return (
      <details className="group mb-9 border border-line bg-surface lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 p-4 text-fg outline-none transition-colors hover:text-accent focus-visible:outline focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          <FiList className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">Inhaltsverzeichnis</span>
            <span className="block text-xs text-muted">{headings.filter((heading) => heading.level === 2).length || headings.length} Abschnitte</span>
          </span>
          <FiChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180 motion-reduce:transition-none" aria-hidden="true" />
        </summary>
        <nav aria-label="Inhaltsverzeichnis" className="border-t border-line p-4">
          {links}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Inhaltsverzeichnis" className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain pr-2">
      <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
        <FiList className="h-4 w-4 text-accent" aria-hidden="true" />
        Inhalt
      </div>
      {links}
    </nav>
  );
};
