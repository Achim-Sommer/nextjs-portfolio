'use client';

import { createContext, useContext, type ReactNode } from 'react';

export type PortfolioLocale = 'de' | 'en';

const LocaleContext = createContext<PortfolioLocale>('de');

export function PortfolioLocaleProvider({ locale, children }: { locale: PortfolioLocale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function usePortfolioLocale() {
  const locale = useContext(LocaleContext);
  return { locale, t: (de: string, en: string) => locale === 'en' ? en : de };
}
