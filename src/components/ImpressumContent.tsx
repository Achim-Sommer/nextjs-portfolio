import LegalPage from '@/components/legal/LegalPage';

export default function ImpressumContent() {
  return (
    <LegalPage eyebrow="Rechtliches" title="Impressum">
      <section>
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          Achim Sommer
          <br />
          Adalbertsteinweg 156
          <br />
          52066 Aachen
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>E-Mail: <a href="mailto:imprint@achimsommer.com">imprint@achimsommer.com</a></p>
        <p>Kontaktformular: <a href="/kontakt">achimsommer.com/kontakt</a></p>
        <p>
          Über das Kontaktformular ist eine unmittelbare elektronische Kontaktaufnahme möglich; Anfragen werden
          in der Regel innerhalb von 48 Stunden beantwortet.
        </p>
      </section>

      <section>
        <h2>Umsatzsteuer-ID</h2>
        <p>Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:</p>
        <p>DE320790671</p>
      </section>

      <section>
        <h2>Redaktionell Verantwortlicher</h2>
        <p>Achim Sommer</p>
      </section>

      <section>
        <h2 className="hyphens-auto break-words">Verbraucherstreitbeilegung/<wbr />Universalschlichtungsstelle</h2>
        <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
      </section>

      <section>
        <h2>Haftung für Inhalte</h2>
        <p>
          Für eigene Inhalte auf diesen Seiten sind wir nach den allgemeinen Gesetzen verantwortlich.
          Wenn uns Rechtsverletzungen bekannt werden, entfernen wir die betroffenen Inhalte umgehend.
        </p>
      </section>

      <section>
        <h2>Haftung für Links</h2>
        <p>
          Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
        </p>
        <p>
          Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.
        </p>
      </section>
    
    </LegalPage>
  );
}
