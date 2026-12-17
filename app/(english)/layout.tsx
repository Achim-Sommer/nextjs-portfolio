import DocumentShell, { portfolioMetadata, viewport as sharedViewport } from '../document-shell';

export const viewport = sharedViewport;
export const metadata = portfolioMetadata('en');

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell locale="en">{children}</DocumentShell>;
}
