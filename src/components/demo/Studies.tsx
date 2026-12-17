'use client';
import { usePortfolioLocale } from './locale';
import { modulesEn, topicsEn, paperTitlesEn } from './studies-en';
import { papers } from '@/data/papers';
import { Section, SectionHeading } from '../home/primitives';

const modules = [
  ['Geschäftsprozessmanagement und -automatisierung', '3. Semester', 'Hausarbeit', '1,0'],
  ['Betriebliche Informationssysteme & E-Business', '4. Semester', 'Klausur', '1,0'],
  ['Projekt: ERP', '4. Semester', 'Projektarbeit', '1,0'],
  ['Projekt: Forschungsmethoden', '5. Semester', 'Präsentation', '1,0'],
  ['Informations- und IT-Management', '6. Semester', 'Hausarbeit', '1,3'],
  ['Projekt: Anwendungsentwicklung', '6. Semester', 'Präsentation', '1,0'],
];

const topics = [
  [
    'Projekt ERP',
    'Generative KI in SAP S/4HANA',
    'Ich habe untersucht, wie gut sich Berichte aus SAP S/4HANA Embedded Analytics mit generativer KI für die Geschäftsleitung zusammenfassen lassen und wo die Grenzen liegen.',
  ],
  [
    'Anwendungsentwicklung · Zweierprojekt',
    'OrbRush · Multiplayer im Browser',
    'Zu zweit haben wir ein Echtzeit-Arenaspiel in TypeScript entwickelt. Der Server verwaltet den Spielzustand und hält die Browser über Socket.IO synchron.',
  ],
  [
    'Geschäftsprozessmanagement und -automatisierung',
    'Zugriffsrechte in Active Directory und Entra ID',
    'Vom ersten Arbeitstag bis zum Austritt habe ich die Vergabe und den Entzug von Berechtigungen mit BPMN modelliert und Empfehlungen für den Prozess abgeleitet.',
  ],
];

export default function Studies() {
  const { t, locale } = usePortfolioLocale();
  return (
    <Section id="studium">
      <SectionHeading index="04" label={t("Studium", "Education")} title={t("Wirtschaftsinformatik an der FOM.", "Business Information Systems at FOM.")}>
        <p>
          {t("An der FOM in Köln habe ich berufsbegleitend Wirtschaftsinformatik studiert. Themen aus meinem IT-Alltag habe ich in den Studienarbeiten aufgegriffen, von Zugriffsrechten bis zum Umgang mit KI.", "I studied Business Information Systems part-time at FOM in Cologne. My coursework drew on everyday IT work, from managing access rights to governing AI use.")}
        </p>
      </SectionHeading>
      <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-10">
        <h3 className="text-xl mb-4 lg:col-span-4">{t("Bachelorarbeit", "Bachelor’s thesis")}</h3>
        <div className="lg:col-span-8 mb-10 lg:mb-0 border-l-2 border-[#02c7b2] pl-5 sm:pl-7">
          <h4 className="text-2xl sm:text-3xl tracking-tight leading-tight text-fg">
            {t("Governance von Shadow AI in Unternehmen", "Governing shadow AI in organizations")}
          </h4>
          <p className="mt-2 text-base text-fg">
            {t("Entwicklung und Evaluation eines Reifegradmodells mit Selbstcheck", "Developing and evaluating a maturity model with a self-assessment")}
          </p>
          <p className="mt-4 max-w-2xl text-muted leading-relaxed">
            {t("Was passiert, wenn Mitarbeitende KI-Tools nutzen, die im Unternehmen niemand freigegeben hat? In meiner Bachelorarbeit habe ich einen Selbstcheck entwickelt, mit dem Unternehmen einschätzen können, wie gut sie auf diese Nutzung vorbereitet sind.", "What happens when employees use AI tools their organization hasn’t approved? I developed a self-assessment that helps organizations see how ready they are to deal with that use.")}
          </p>
          <p className="mt-5 text-xs font-mono text-[#02c7b2]">{t("Eingereicht · Bewertung steht aus", "Submitted · Grade pending")}</p>
        </div>
        <h3 className="text-xl mb-4 lg:col-span-4">{t("Module und Arbeiten", "Modules and papers")}</h3>
        <div className="lg:col-span-8">
          <details className="border-t border-line group" id="fom-module">
            <summary className="cursor-pointer py-5 text-sm text-fg hover:text-[#02c7b2]">
              {t("Sechs ausgewählte Module mit Prüfungsform und Note", "Six selected modules, with assessment types and grades")}
            </summary>
            <ul className="pb-5">
              {(locale === "en" ? modulesEn : modules).map(([name, semester, exam, grade]) => (
                <li key={name} className="flex items-start gap-5 sm:gap-8 border-t border-line py-4">
                  <span className="font-mono text-[#02c7b2] text-xl">
                    <span className="sr-only">{t("Note ", "Grade ")}</span>
                    {grade}
                  </span>
                  <div className="min-w-0">
                    <span
                      className="block leading-snug"
                      lang={locale}
                      style={{ hyphens: 'auto', overflowWrap: 'anywhere' }}
                    >
                      {name}
                    </span>
                    <span className="mt-1 block text-sm text-muted">
                      {semester} · {exam}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </details>
          <h4 className="pt-6 pb-4 border-t border-line font-mono text-xs tracking-widest text-muted uppercase">
            {t("Drei Studienarbeiten im Fokus", "Three featured papers")}
          </h4>
          {(locale === "en" ? topicsEn : topics).map(([subject, title, description], i) => (
            <article key={title} className="flex items-start gap-5 sm:gap-8 border-t border-line py-6">
              <span className="font-mono text-[#02c7b2] text-xl">
                <span className="sr-only">{t("Note ", "Grade ")}</span>
                {locale === "en" ? papers[i].grade.replace(",", ".") : papers[i].grade}
              </span>
              <div className="min-w-0">
                <p className="mb-1 text-xs text-muted break-words">{subject}</p>
                <h4 className="text-lg font-medium leading-snug">{title}</h4>
                <p className="mt-2 text-muted leading-relaxed text-[15px]">{description}</p>
              </div>
            </article>
          ))}
          <details className="border-t border-line">
            <summary className="cursor-pointer py-5 text-sm hover:text-accent">
              {t("Sieben ausgewählte Arbeiten mit Titel und Note", "Seven selected papers with grades")}
            </summary>
            <ul>
              {papers.map((p, i) => (
                <li className="flex gap-5 py-3 border-t border-line text-sm text-muted" key={p.title}>
                  <span className="font-mono text-fg">{locale === "en" ? p.grade.replace(",", ".") : p.grade}</span>
                  {locale === "en" ? paperTitlesEn[i] : p.title}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </Section>
  );
}
