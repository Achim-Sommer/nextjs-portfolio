import { Suspense } from 'react';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import MainContent from '@/components/demo/MainContent';
import { getAllPosts } from '../../../lib/blog';

export const revalidate = 3600; // ISR: Seite wird stündlich neu generiert

export default function Home() {
  const latestPosts = getAllPosts().filter((p) =>
    [
      'intune-fuer-kleine-unternehmen',
      'backup-strategie-mittelstand',
      'coolify-erfahrungen-im-betrieb',
    ].includes(p.slug),
  );

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <MainContent latestPosts={latestPosts} />
    </Suspense>
  );
}
