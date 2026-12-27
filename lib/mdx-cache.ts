import { LRUCache } from 'lru-cache';
import { serialize } from 'next-mdx-remote/serialize';
import type { MDXRemoteSerializeResult } from 'next-mdx-remote';
import type { Root, RootContent, ElementContent } from 'hast';
import { createHash } from 'crypto';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';

export type ArticleHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

type CompiledArticle = {
  mdxSource: MDXRemoteSerializeResult;
  headings: ArticleHeading[];
};

const mdxCache = new LRUCache<string, CompiledArticle>({
  max: 50,
  ttl: 1000 * 60 * 60 // Cache für 1 Stunde (TTL in Millisekunden)
});

function nodeText(node: RootContent | ElementContent): string {
  if (node.type === 'text') return node.value;
  if ('children' in node) return node.children.map(nodeText).join('');
  return '';
}

/** Erfasst die von rehype-slug bereits vergebenen IDs, ohne eine zweite Slug-Logik. */
function collectHeadings(tree: Root): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  function walk(node: Root | RootContent | ElementContent) {
    if (node.type === 'element' && (node.tagName === 'h2' || node.tagName === 'h3')) {
      const id = node.properties.id;
      const text = nodeText(node).trim();
      if (typeof id === 'string' && id && text) {
        headings.push({ id, text, level: node.tagName === 'h2' ? 2 : 3 });
      }
    }
    if ('children' in node) node.children.forEach(walk);
  }
  walk(tree);
  return headings;
}

export async function getCompiledMDX(source: string): Promise<CompiledArticle> {
  const cacheKey = createHash('md5').update(source).digest('hex');
  const cached = mdxCache.get(cacheKey);
  if (cached) return cached;

  // Die Überschriften stammen exakt aus demselben AST wie der MDX-Artikel.
  // Dadurch gibt es bereits im ausgelieferten HTML Sprunglinks, auch bei deaktiviertem JS.
  let headings: ArticleHeading[] = [];
  const captureHeadings = () => (tree: Root) => { headings = collectHeadings(tree); };
  const mdxSource = await serialize(source, {
    parseFrontmatter: true,
    // Eigene Inhalte aus dem Repo: Ausdrücke wie width={1600} in Komponenten erlauben,
    // gefährliche Konstrukte (eval, Function usw.) bleiben blockiert.
    blockJS: false,
    blockDangerousJS: true,
    mdxOptions: {
      development: process.env.NODE_ENV === 'development',
      remarkPlugins: [remarkGfm],
      // Bestehende Anker-IDs unverändert lassen.
      rehypePlugins: [rehypeSlug, captureHeadings]
    }
  });

  const compiled = { mdxSource, headings };
  mdxCache.set(cacheKey, compiled);
  return compiled;
}
