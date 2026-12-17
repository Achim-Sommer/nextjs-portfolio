'use client';

import { usePortfolioLocale } from './locale';
import { FiArrowUpRight } from 'react-icons/fi';
import { Eyebrow, Reveal, Section } from '../home/primitives';

const EMAIL = 'dev@achimsommer.com';

export default function Contact() {
  const { t } = usePortfolioLocale();
  return (
    <Section id="kontakt">
      <Reveal className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4 lg:pt-4">
          <Eyebrow index="07">{t("Kontakt", "Contact")}</Eyebrow>
        </div>
        <div className="lg:col-span-8">
          <h2 className="text-[clamp(2.75rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.045em] text-fg">
            {t("Lass uns sprechen.", "Let’s talk.")}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {t("Ob IT-Infrastruktur, ein Webprojekt oder einfach Erfahrungsaustausch: Schreib mir, ich melde mich zeitnah.", "Whether it’s IT infrastructure, a web project, or just a chance to compare notes, drop me a line and I’ll get back to you soon.")}
          </p>

          <a
            href={`mailto:${EMAIL}`}
            className="group mt-10 inline-flex items-center gap-3 border-b border-[#3a3a37] pb-2 text-2xl text-fg transition-colors duration-200 hover:border-accent sm:text-3xl"
          >
            {EMAIL}
            <FiArrowUpRight
              className="h-6 w-6 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>

          <Keys />
        </div>
      </Reveal>
    </Section>
  );
}
import { FiGithub, FiLinkedin, FiCopy, FiMessageSquare } from 'react-icons/fi';
import { useState } from 'react';
function Keys() {
  const { t } = usePortfolioLocale();
  const [msg, set] = useState('');
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      set(t('Adresse kopiert.', 'Email address copied.'));
    } catch {
      set(t('Zum Kopieren markieren: ', 'Select to copy: ') + EMAIL);
    }
  }
  return (
    <>
      <div className="keypad">
        <a href="https://github.com/Achim-Sommer">
          <FiGithub />
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/achim-sommer-b898a2185/">
          <FiLinkedin />
          LinkedIn
        </a>
        <button onClick={copy}>
          <FiCopy />
          {t("Mail kopieren", "Copy email")}
        </button>
        <a href="/kontakt">
          <FiMessageSquare />
          {t("Formular", "Contact form (German)")}
        </a>
      </div>
      <div role="status" className="mt-4 text-sm text-muted min-h-6">
        {msg}
      </div>
    </>
  );
}
