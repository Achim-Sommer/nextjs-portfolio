'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const BackToTop = dynamic(() => import('@/components/BackToTop'), { ssr: false });
const CookieBanner = dynamic(() => import('@/components/CookieBanner'), { ssr: false });

export default function ClientWidgets({ locale = 'de' }: { locale?: 'de' | 'en' }) {
  return (
    <Suspense>
      <BackToTop locale={locale} />
      <CookieBanner locale={locale} />
    </Suspense>
  );
}
