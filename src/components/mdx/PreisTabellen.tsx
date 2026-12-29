import { HOSTING_PRODUCTS, RENT_DISCOUNT, breakEvenMonths, eur, findProduct, lifetimeCost, lifetimeRunning, formatBreakEvenMonths } from '@/data/hosting-prices';

/** „ca. 8,12 Monate“, glatte Werte ohne „ca.“ */
const monthsLabel = (v: number) => {
  if (!Number.isFinite(v)) return 'rechnet sich nicht';
  const rounded = Math.round(v * 100) / 100;
  return `${Number.isInteger(rounded) ? '' : 'ca. '}${formatBreakEvenMonths(rounded)} Monate`;
};

/** Break-even aller Produkte mit ZapX Pass und für den Fall, dass der Pass ohnehin läuft. Daten aus src/data/hosting-prices.ts */
export function BreakEvenTabelle() {
  return (
    <table>
      <thead>
        <tr>
          <th>Produkt</th>
          <th>Miete je 30 Tage</th>
          <th>Lifetime einmalig</th>
          <th>Break-even mit ZapX Pass</th>
          <th>Break-even, wenn der Pass schon läuft</th>
        </tr>
      </thead>
      <tbody>
        {HOSTING_PRODUCTS.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            <td>{eur(p.monthly)}</td>
            <td>{eur(p.lifetime)}</td>
            <td>{monthsLabel(breakEvenMonths(p))}</td>
            <td>{monthsLabel(breakEvenMonths(p, 0, false))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const savingLabel = (v: number) => {
  const cents = Math.round(v * 100) / 100;
  if (cents === 0) return 'Gleichstand';
  return cents > 0 ? eur(cents) : `Miete ${eur(-cents)} günstiger`;
};

/** Ersparnis durch Lifetime nach 1, 2 und 5 Jahren (ohne Mietrabatt, inklusive ZapX Pass) */
export function ErsparnisTabelle() {
  const years = [1, 2, 5];
  return (
    <table>
      <thead>
        <tr>
          <th>Produkt</th>
          {years.map((y) => (
            <th key={y}>nach {y === 1 ? '1 Jahr' : `${y} Jahren`}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {HOSTING_PRODUCTS.map((p) => (
          <tr key={p.id}>
            <td>{p.name}</td>
            {years.map((y) => (
              <td key={y}>{savingLabel(p.monthly * 12 * y - lifetimeCost(p, 12 * y))}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Kosten eines Produkts über mehrere Laufzeiten: Miete, Miete mit Rabatt, Lifetime inklusive ZapX Pass */
export function LaufzeitTabelle({ product, months = '3,6,9,12,24,36' }: { product: string; months?: string }) {
  const p = findProduct(product);
  if (!p) return null;
  const discounted = p.monthly * (1 - RENT_DISCOUNT);
  return (
    <table>
      <thead>
        <tr>
          <th>Laufzeit</th>
          <th>Mieten ({eur(p.monthly)} pro Monat)</th>
          <th>Mieten mit Code (ca. {eur(discounted)} pro Monat)</th>
          <th>
            Lifetime ({eur(p.lifetime)} einmalig plus {eur(lifetimeRunning(p))} ZapX Pass je 30 Tage)
          </th>
        </tr>
      </thead>
      <tbody>
        {months.split(',').map((m) => {
          const n = Number(m);
          return (
            <tr key={m}>
              <td>{n} Monate</td>
              <td>{eur(p.monthly * n)}</td>
              <td>{eur(discounted * n)}</td>
              <td>{eur(lifetimeCost(p, n))}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
