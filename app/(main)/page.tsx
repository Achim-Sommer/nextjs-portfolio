import { Suspense } from 'react';
import type { Metadata } from 'next';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import MainContent from '@/components/demo/MainContent';
import { getLatestPosts } from '../../lib/blog';

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: { de: '/', en: '/en', 'x-default': '/' } },
};

export const revalidate = 3600; // ISR: Seite wird stündlich neu generiert

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <MainContent latestPosts={latestPosts} />
    </Suspense>
  );
}
