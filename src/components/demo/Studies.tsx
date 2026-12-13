'use client';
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
  return (
    <Section id="studium">
      <SectionHeading index="04" label="Studium" title="Wirtschaftsinformatik an der FOM.">
        <p>
          An der FOM in Köln habe ich berufsbegleitend Wirtschaftsinformatik studiert. Themen aus meinem
          IT-Alltag habe ich in den Studienarbeiten aufgegriffen, von Zugriffsrechten bis zum Umgang mit KI.
        </p>
      </SectionHeading>
      <div className="mt-10 lg:grid lg:grid-cols-12 lg:gap-10">
        <h3 className="text-xl mb-4 lg:col-span-4">Bachelorarbeit</h3>
        <div className="lg:col-span-8 mb-10 lg:mb-0 border-l-2 border-[#02c7b2] pl-5 sm:pl-7">
          <h4 className="text-2xl sm:text-3xl tracking-tight leading-tight text-fg">
            Governance von Shadow AI in Unternehmen
          </h4>
          <p className="mt-2 text-base text-fg">
            Entwicklung und Evaluation eines Reifegradmodells mit Selbstcheck
          </p>
          <p className="mt-4 max-w-2xl text-muted leading-relaxed">
            Was passiert, wenn Mitarbeitende KI-Tools nutzen, die im Unternehmen niemand freigegeben hat? In
            meiner Bachelorarbeit habe ich einen Selbstcheck entwickelt, mit dem Unternehmen einschätzen
            können, wie gut sie auf diese Nutzung vorbereitet sind.
          </p>
          <p className="mt-5 text-xs font-mono text-[#02c7b2]">Eingereicht · Bewertung steht aus</p>
        </div>
        <h3 className="text-xl mb-4 lg:col-span-4">Module und Arbeiten</h3>
        <div className="lg:col-span-8">
          <details className="border-t border-line group" id="fom-module">
            <summary className="cursor-pointer py-5 text-sm text-fg hover:text-[#02c7b2]">
              Sechs ausgewählte Module mit Prüfungsform und Note
            </summary>
            <ul className="pb-5">
              {modules.map(([name, semester, exam, grade]) => (
                <li key={name} className="flex items-start gap-5 sm:gap-8 border-t border-line py-4">
                  <span className="font-mono text-[#02c7b2] text-xl">
                    <span className="sr-only">Note </span>
                    {grade}
                  </span>
                  <div className="min-w-0">
                    <span
                      className="block leading-snug"
                      lang="de"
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
            Drei Studienarbeiten im Fokus
          </h4>
          {topics.map(([subject, title, description], i) => (
            <article key={title} className="flex items-start gap-5 sm:gap-8 border-t border-line py-6">
              <span className="font-mono text-[#02c7b2] text-xl">
                <span className="sr-only">Note </span>
                {papers[i].grade}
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
              Sieben ausgewählte Arbeiten mit Titel und Note
            </summary>
            <ul>
              {papers.map((p) => (
                <li className="flex gap-5 py-3 border-t border-line text-sm text-muted" key={p.title}>
                  <span className="font-mono text-fg">{p.grade}</span>
                  {p.title}
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </Section>
  );
}
