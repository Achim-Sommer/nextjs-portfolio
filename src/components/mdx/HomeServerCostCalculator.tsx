'use client';

import { useId, useState } from 'react';
import { calculateHomeServerCosts, HOME_SERVER_DEFAULTS, type RentPeriod, type HomeServerCostInput, type BreakEven } from '@/data/home-server-costs';

type NumberKey = Exclude<keyof HomeServerCostInput, 'rentPeriod'>;
type Fields = Record<NumberKey, string>;
type InputDefinition = { key: NumberKey; label: string; unit: string; max: number; step: number; min?: number };

const inputs: Record<'home' | 'cloud' | 'duration', InputDefinition[]> = {
  home: [
    { key: 'purchase', label: 'Anschaffung inkl. Einrichtung', unit: '€', max: 100000, step: 0.01 },
    { key: 'residual', label: 'Restwert am Ende', unit: '€', max: 100000, step: 0.01 },
    { key: 'watts', label: 'Ø gemessene Leistung', unit: 'W', max: 10000, step: 0.1 },
    { key: 'electricity', label: 'Strompreis', unit: '€/kWh', max: 10, step: 0.001 },
    { key: 'homeExtras', label: 'Weitere Kosten pro Monat', unit: '€', max: 10000, step: 0.01 },
  ],
  cloud: [
    { key: 'rent', label: 'Servermiete', unit: '€', max: 10000, step: 0.01 },
    { key: 'cloudExtras', label: 'Weitere Kosten pro Monat', unit: '€', max: 10000, step: 0.01 },
    { key: 'cloudSetup', label: 'Einrichtung einmalig', unit: '€', max: 100000, step: 0.01 },
  ],
  duration: [{ key: 'months', label: 'Nutzungsdauer', unit: 'Monate', min: 1, max: 120, step: 1 }],
};

const definitions = [...inputs.home, ...inputs.cloud, ...inputs.duration];
const initialFields = () => Object.fromEntries(definitions.map(({ key }) => [key, String(HOME_SERVER_DEFAULTS[key])])) as Fields;
const money = (value: number) => value.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const number = (value: number, maxDecimals = 1) => value.toLocaleString('de-DE', { maximumFractionDigits: maxDecimals });
const sideName = (side: 'home' | 'cloud') => side === 'home' ? 'Heimserver' : 'Mietserver';
const fieldClass = 'flex min-w-0 items-center border border-line bg-canvas focus-within:border-accent';

function parseFields(fields: Fields, period: RentPeriod): HomeServerCostInput | null {
  const values = Object.fromEntries(definitions.map(({ key }) => [key, fields[key].trim() === '' ? NaN : Number(fields[key])])) as Omit<HomeServerCostInput, 'rentPeriod'>;
  if (definitions.some(({ key, min, max }) => !Number.isFinite(values[key]) || values[key] < (min ?? 0) || values[key] > max)) return null;
  return { ...values, rentPeriod: period };
}

function breakEvenText(result: BreakEven, months: number) {
  if (result.kind === 'equal') return 'Bei diesen Annahmen sind die Kosten über jede Laufzeit gleich.';
  if (result.kind === 'always-cheaper') {
    return `Unter diesen Annahmen bleibt der ${sideName(result.side)} ab Betriebsbeginn günstiger (bei Start ggf. gleich teuer).`;
  }
  return `Rechnerischer Gleichstand nach ca. ${number(result.month)} Monaten${result.month > months ? ' (außerhalb deiner gewählten Laufzeit)' : ''}. Danach ist der ${sideName(result.cheaperAfter)} günstiger.`;
}

export default function HomeServerCostCalculator() {
  const id = useId();
  const [fields, setFields] = useState(initialFields);
  const [rentPeriod, setRentPeriod] = useState<RentPeriod>(HOME_SERVER_DEFAULTS.rentPeriod);
  const parsed = parseFields(fields, rentPeriod);
  const result = parsed ? calculateHomeServerCosts(parsed) : null;

  const invalid = (def: InputDefinition) => {
    const value = Number(fields[def.key]);
    return fields[def.key].trim() === '' || !Number.isFinite(value) || value < (def.min ?? 0) || value > def.max ||
      (def.key === 'months' && !Number.isInteger(value)) ||
      (def.key === 'residual' && value > Number(fields.purchase));
  };

  const renderInput = (def: InputDefinition) => (
    <label key={def.key} className="block min-w-0" htmlFor={`${id}-${def.key}`}>
      <span className="mb-1.5 block text-sm text-muted">{def.label}</span>
      <span className={`${fieldClass} ${invalid(def) ? 'border-accent' : ''}`}>
        <input
          id={`${id}-${def.key}`}
          type="number"
          inputMode={def.key === 'months' ? 'numeric' : 'decimal'}
          min={def.min ?? 0}
          max={def.max}
          step={def.step}
          value={fields[def.key]}
          onChange={(event) => setFields((old) => ({ ...old, [def.key]: event.target.value }))}
          aria-invalid={invalid(def)}
          aria-describedby={invalid(def) && !result ? `${id}-error` : undefined}
          className="min-w-0 w-full bg-transparent px-3 py-2.5 font-mono text-fg outline-none"
        />
        <span className="shrink-0 pr-3 text-xs text-faint" aria-hidden="true">{def.unit}</span>
        <span className="sr-only">in {def.unit === 'W' ? 'Watt' : def.unit === '€/kWh' ? 'Euro pro Kilowattstunde' : def.unit === '€' ? 'Euro' : 'Monaten'}</span>
      </span>
    </label>
  );

  const difference = result ? result.difference : 0;
  // Eine Differenz unter einem halben Cent ist im angezeigten Modell ein Gleichstand.
  const equal = Math.abs(difference) < 0.005;
  const maxTotal = result ? Math.max(result.homeTotal, result.cloudTotal) : 0;

  return (
    <section className="not-article my-10 min-w-0 border border-line bg-surface p-4 sm:p-7" aria-label="Heimserver-Kostenrechner">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Kostenrechner / 24-7-Betrieb</div>
          <div className="mt-1 text-lg font-medium text-fg">Eigene Hardware oder Mietserver?</div>
        </div>
        <button
          type="button"
          className="border border-line px-3 py-2 text-sm text-muted hover:border-accent hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          onClick={() => { setFields(initialFields()); setRentPeriod(HOME_SERVER_DEFAULTS.rentPeriod); }}
        >
          Beispiel zurücksetzen
        </button>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <fieldset className="min-w-0 space-y-3">
          <legend className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-fg">01 / Heimserver</legend>
          {inputs.home.map(renderInput)}
        </fieldset>
        <fieldset className="min-w-0 space-y-3">
          <legend className="mb-2 font-mono text-xs uppercase tracking-[0.12em] text-fg">02 / Mietserver</legend>
          {renderInput(inputs.cloud[0])}
          <label className="block min-w-0">
            <span className="mb-1.5 block text-sm text-muted">Abrechnungsintervall der Miete</span>
            <select
              value={rentPeriod}
              onChange={(event) => setRentPeriod(event.target.value as RentPeriod)}
              className="w-full min-w-0 border border-line bg-canvas px-3 py-2.5 text-fg outline-none focus:border-accent"
            >
              <option value="30days">Je 30 Tage</option>
              <option value="month">Je Kalendermonat</option>
            </select>
          </label>
          {inputs.cloud.slice(1).map(renderInput)}
          {renderInput(inputs.duration[0])}
        </fieldset>
      </div>
      {!result || !parsed ? (
        <p id={`${id}-error`} role="status" className="mt-6 border border-accent/70 bg-canvas p-3 text-sm text-fg">
          Bitte fülle alle Felder mit gültigen, nicht negativen Werten aus. Der Restwert darf höchstens dem Anschaffungspreis entsprechen; die Laufzeit muss zwischen 1 und 120 ganzen Monaten liegen. Die Eingabefelder haben Obergrenzen.
        </p>
      ) : (
        <>
          <div className="mt-7 border-t border-line pt-5" aria-live="polite" aria-atomic="true">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint">Nach {parsed.months} Monaten</div>
            <div className="mt-1 break-words text-xl font-medium text-fg">
              {equal ? 'Beide Varianten kosten gleich viel.' : <>{sideName(difference > 0 ? 'home' : 'cloud')} spart <span className="text-accent">{money(Math.abs(difference))}</span></>}
            </div>
          </div>
          <div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
            {([
              { title: 'Heimserver', value: result.homeTotal, cheaper: !equal && difference > 0, items: [
                ['Anschaffung − Restwert', result.homeFixed],
                ['Strom', result.electricityTotal],
                ['Weitere Kosten', result.homeExtraTotal],
              ] },
              { title: 'Mietserver', value: result.cloudTotal, cheaper: !equal && difference < 0, items: [
                ['Einrichtung', parsed.cloudSetup],
                ['Miete', result.rentTotal],
                ['Weitere Kosten', result.cloudExtraTotal],
              ] },
            ] as const).map((side) => (
              <div key={side.title} className="min-w-0 border border-line bg-canvas p-3 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
                  <span>{side.title}</span>
                  {side.cheaper && <span className="font-mono text-[10px] uppercase tracking-wide text-accent">Günstiger</span>}
                </div>
                <div className="mt-1 break-words font-mono text-lg text-fg">{money(side.value)}</div>
                <div aria-hidden="true" className="mt-2 h-2 overflow-hidden bg-surface">
                  <div className={`h-full ${side.cheaper ? 'bg-accent' : 'bg-muted'}`} style={{ width: `${maxTotal > 0 ? 100 * side.value / maxTotal : 0}%` }} />
                </div>
                <dl className="mt-4 space-y-2 border-t border-line pt-3 text-xs">
                  {side.items.map(([label, amount]) => (
                    <div className="flex flex-wrap justify-between gap-x-3 gap-y-1" key={label}>
                      <dt className="text-muted">{label}</dt>
                      <dd className="break-all font-mono text-fg">{money(amount)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 border border-line p-3 text-sm sm:grid-cols-2">
            <div>
              <span className="block text-muted">Stromverbrauch pro Jahr</span>
              <span className="font-mono text-fg">{number(result.kWhPerYear)} kWh</span>
            </div>
            <div>
              <span className="block text-muted">Stromkosten pro Monat</span>
              <span className="font-mono text-fg">{money(result.electricityPerMonth)}</span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-fg">{breakEvenText(result.breakEven, parsed.months)}</p>
          <p className="mt-2 text-xs leading-relaxed text-faint">
            Gleichstand mit konstanten Preisen und festem geschätztem Restwert. {parsed.months} Monate entsprechen hier {number(result.days, 2)} Tagen (365/12 Tage je Monat). {rentPeriod === '30days' ? '30-Tage-Mietpreise werden zeitanteilig umgerechnet; tatsächlich abgerechnete volle Perioden, Rabatte und Rundung können abweichen. ' : ''}
            Jeweils nur zusätzliche Kosten berücksichtigen, keine Inflation, Finanzierung, Arbeitszeit oder Ausfallrisiken. Die voreingestellten Werte sind frei gewählte Beispielannahmen, kein Tarifangebot.
          </p>
        </>
      )}
    </section>
  );
}
