export type RentPeriod = 'month' | '30days';

export type HomeServerCostInput = {
  purchase: number;
  residual: number;
  watts: number;
  electricity: number;
  homeExtras: number;
  rent: number;
  rentPeriod: RentPeriod;
  cloudExtras: number;
  cloudSetup: number;
  months: number;
};

export const HOME_SERVER_DEFAULTS: HomeServerCostInput = {
  purchase: 300,
  residual: 60,
  watts: 30,
  electricity: 0.3,
  homeExtras: 2,
  rent: 15,
  rentPeriod: '30days',
  cloudExtras: 2,
  cloudSetup: 0,
  months: 36,
};

export const DAYS_PER_MONTH = 365 / 12;
const EPS = 1e-8;

export type BreakEven =
  | { kind: 'equal' }
  | { kind: 'always-cheaper'; side: 'home' | 'cloud' }
  | { kind: 'crossing'; month: number; cheaperAfter: 'home' | 'cloud' };

/**
 * Eine lineare Modellrechnung für 24/7-Betrieb. Monate sind immer
 * durchschnittliche Kalendermonate (365/12 Tage), unabhängig vom Miettarif.
 * Der Restwert ist nur ein fester Schätzwert, nicht eine Abschreibungsfunktion.
 */
export function calculateHomeServerCosts(input: HomeServerCostInput) {
  const {
    purchase, residual, watts, electricity, homeExtras, rent,
    rentPeriod, cloudExtras, cloudSetup, months,
  } = input;
  const values = [purchase, residual, watts, electricity, homeExtras, rent, cloudExtras, cloudSetup, months];
  if (!values.every((v) => Number.isFinite(v) && v >= 0) || residual > purchase || !Number.isInteger(months) || months < 1 || months > 120 || !['month', '30days'].includes(rentPeriod)) {
    return null;
  }

  const days = months * DAYS_PER_MONTH;
  const kWhPerYear = (watts / 1000) * 24 * 365;
  const electricityPerMonth = kWhPerYear * electricity / 12;
  const homeFixed = purchase - residual;
  const homeRunning = electricityPerMonth + homeExtras;
  const rentPerMonth = rentPeriod === '30days' ? rent * (DAYS_PER_MONTH / 30) : rent;
  const cloudRunning = rentPerMonth + cloudExtras;
  const electricityTotal = electricityPerMonth * months;
  const rentTotal = rentPerMonth * months;
  const homeExtraTotal = homeExtras * months;
  const cloudExtraTotal = cloudExtras * months;
  const homeTotal = homeFixed + electricityTotal + homeExtraTotal;
  const cloudTotal = cloudSetup + rentTotal + cloudExtraTotal;
  if (![homeTotal, cloudTotal, kWhPerYear, days].every(Number.isFinite)) return null;

  // Die Differenz ist linear: Differenz der Fixkosten + Differenz der laufenden Kosten × Monate.
  const fixedDifference = homeFixed - cloudSetup;
  const slopeDifference = homeRunning - cloudRunning;
  let breakEven: BreakEven;
  if (Math.abs(slopeDifference) < EPS) {
    breakEven = Math.abs(fixedDifference) < EPS
      ? { kind: 'equal' }
      : { kind: 'always-cheaper', side: fixedDifference < 0 ? 'home' : 'cloud' };
  } else {
    const crossing = -fixedDifference / slopeDifference;
    const cheaperAfter = slopeDifference < 0 ? 'home' : 'cloud';
    breakEven = crossing > EPS
      ? { kind: 'crossing', month: crossing, cheaperAfter }
      : { kind: 'always-cheaper', side: cheaperAfter };
  }

  return {
    days,
    kWhPerYear,
    electricityPerMonth,
    electricityTotal,
    rentPerMonth,
    rentTotal,
    homeExtraTotal,
    cloudExtraTotal,
    homeFixed,
    homeTotal,
    cloudTotal,
    difference: cloudTotal - homeTotal,
    breakEven,
  };
}
