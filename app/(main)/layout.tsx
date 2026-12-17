import DocumentShell, { portfolioMetadata, viewport as sharedViewport } from '../document-shell';

export const viewport = sharedViewport;
export const metadata = portfolioMetadata('de');

export default function GermanLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell locale="de">{children}</DocumentShell>;
}
