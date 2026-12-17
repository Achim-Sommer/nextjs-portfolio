import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ogImageUrl } from '../src/lib/og-image';

const publicDir = join(process.cwd(), 'public');

export function getBlogImages(slug: string, title: string) {
  const hasValidSlug = /^[a-z0-9-]+$/.test(slug);
  const coverPath = `/img/blog/covers/${slug}.jpg`;
  const diagramPath = `/img/og/${slug}.jpg`;
  const cover = hasValidSlug && existsSync(join(publicDir, coverPath)) ? coverPath : null;
  const diagram = hasValidSlug && existsSync(join(publicDir, diagramPath)) ? diagramPath : null;
  const staticImage = cover ?? diagram;

  return {
    cover,
    preview: staticImage ?? ogImageUrl({ title, baseUrl: '' }),
    height: cover ? 675 : 630,
    contentType: staticImage ? 'image/jpeg' : 'image/png',
  };
}
