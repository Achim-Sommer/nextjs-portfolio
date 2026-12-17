import type { Metadata } from 'next';
import DocumentShell from './document-shell';
import SiteHeader from '@/components/home/SiteHeader';
import Footer from '@/components/Footer';
import NotFoundContent from '@/components/notfound/NotFoundContent';

export const metadata: Metadata = {
  title: 'Seite nicht gefunden',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <DocumentShell locale="de">
      <SiteHeader base="/" />
      <main id="main-content">
        <NotFoundContent />
      </main>
      <Footer />
    </DocumentShell>
  );
}
