'use client';
import { usePortfolioLocale } from './locale';
import { useEffect, useRef } from 'react';
import Link from 'next/link';

const socialLinks = [
  { href: 'https://www.linkedin.com/in/achim-sommer-b898a2185/', label: 'LinkedIn' },
  { href: 'https://github.com/Achim-Sommer', label: 'GitHub' },
  { href: 'https://www.youtube.com/@achimsommer', label: 'YouTube' },
  { href: 'https://twitch.tv/achim1337', label: 'Twitch' },
  { href: 'https://www.instagram.com/achim.sommer/', label: 'Instagram' },
];

const pageLinks = [
  { href: '/kontakt', label: 'Kontakt', en: 'Contact (German)' },
  { href: '/blog', label: 'Blog', en: 'Blog (German)' },
  { href: '/server-ram-rechner', label: 'RAM-Rechner', en: 'RAM calculator' },
  { href: '/server-slot-rechner', label: 'Slot-Rechner', en: 'Slot calculator' },
  { href: '/impressum', label: 'Impressum', en: 'Legal notice' },
  { href: '/datenschutz', label: 'Datenschutz', en: 'Privacy policy' },
];

export default function Footer() {
  const { t, locale } = usePortfolioLocale();
  const currentYear = new Date().getFullYear();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!,
      keys = document.querySelector('.keypad');
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('charged');
          timer = window.setTimeout(() => keys?.classList.add('powerAS'), 960);
        } else {
          clearTimeout(timer);
          el.classList.remove('charged');
          keys?.classList.remove('powerAS');
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el.querySelector('.asProcessor')!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      keys?.classList.remove('powerAS');
    };
  }, []);

  return (
    <footer ref={ref} id="footer" className="border-t border-line bg-canvas text-muted">
      <a href="#top" className="asProcessor" aria-label={t("AS-Prozessor – nach oben", "AS processor – back to top")}>
        <span>
          AS<b>.</b>
        </span>
      </a>
      <div className="portfolio-shell mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <Link href={locale === 'en' ? '/en' : '/'} className="flex items-center gap-2.5 text-[15px] font-medium text-fg">
              <span className="h-2 w-2 bg-accent" aria-hidden="true" />
              Achim Sommer
            </Link>
            <p className="mt-3 text-sm">{t("Head of IT bei amber Tech GmbH · Aachen", "Head of IT at amber Tech GmbH · Aachen")}</p>
            <a
              href="mailto:dev@achimsommer.com"
              className="mt-1 inline-block text-sm transition-colors duration-200 hover:text-fg"
            >
              dev@achimsommer.com
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-2 font-mono text-xs uppercase tracking-[0.12em]">
            <ul className="space-y-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors duration-200 hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-2.5">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} hrefLang="de" className="transition-colors duration-200 hover:text-accent">
                    {t(link.label, link.en)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-line pt-6 font-mono text-[11px] text-faint">
          © {currentYear} Achim Sommer
        </p>
      </div>
    </footer>
  );
}
