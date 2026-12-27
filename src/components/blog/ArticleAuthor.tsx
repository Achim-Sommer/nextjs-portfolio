import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight, FiYoutube } from 'react-icons/fi';

export default function ArticleAuthor() {
  return (
    <section aria-labelledby="article-author-title" className="mt-10 border border-line bg-surface p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-[94px_minmax(0,1fr)]">
        <Image
          src="/img/achim-sommer.jpg"
          alt="Achim Sommer"
          width={400}
          height={500}
          sizes="94px"
          className="h-24 w-[94px] border border-line object-cover object-[center_30%] sm:h-[118px]"
        />
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Über den Autor</p>
          <h2 id="article-author-title" className="mt-1 text-xl font-medium tracking-[-0.02em] text-fg">
            <Link href="/" rel="author" className="transition-colors hover:text-accent">Achim Sommer</Link>
          </h2>
          <p className="mt-1 text-sm text-muted">Head of IT &amp; Software Developer · Aachen</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Ich leite die IT eines KI-Startups und arbeite mit IT-Infrastruktur, Netzwerken, Microsoft 365 und Security.
            Seit 2018 entwickle ich außerdem Web-Apps und Gaming-Projekte. Hier im Blog und auf YouTube teile ich
            Anleitungen, Kostenvergleiche und Erfahrungen aus der IT.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-sm">
            <Link href="/#about-me" className="inline-flex min-h-10 items-center gap-2 border border-line px-3 text-fg transition-colors hover:border-accent focus-visible:outline focus-visible:outline-accent">
              Mein Profil <FiArrowUpRight aria-hidden="true" />
            </Link>
            <a href="https://www.youtube.com/@achimsommer" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-2 border border-line px-3 text-fg transition-colors hover:border-accent focus-visible:outline focus-visible:outline-accent">
              <FiYoutube className="text-accent" aria-hidden="true" /> YouTube <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
