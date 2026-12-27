import { useMemo, useState } from 'react';
import type { LatestBlogPost } from '../../../lib/blog';
import PostList from './PostList';
import BlogSearch from '@/components/BlogSearch';
import BlogFilter from '@/components/BlogFilter';

/** Initial alle Artikel als serverseitiges HTML; Filter werden erst nach Benutzereingabe angewandt. */
export default function ArticleBrowser({
  posts,
  topics,
  activeTopic,
}: {
  posts: LatestBlogPost[];
  topics: { name: string; slug: string }[];
  activeTopic?: string;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-desc');
  const [category, setCategory] = useState('');

  const categories = useMemo(() => Array.from(new Set(posts.flatMap((post) => post.frontmatter.tags ?? [])))
    .filter((name) => name !== activeTopic)
    .sort((a, b) => a.localeCompare(b, 'de')), [posts, activeTopic]);

  const result = useMemo(() => {
    const words = searchQuery.trim().toLocaleLowerCase('de').split(/\s+/).filter(Boolean);
    return posts
      .filter(({ frontmatter }) => {
        const haystack = `${frontmatter.title} ${frontmatter.description} ${frontmatter.tags?.join(' ') ?? ''}`.toLocaleLowerCase('de');
        return words.every((word) => haystack.includes(word)) && (!category || frontmatter.tags?.includes(category));
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'date-asc': return a.frontmatter.date.localeCompare(b.frontmatter.date);
          case 'title': return a.frontmatter.title.localeCompare(b.frontmatter.title, 'de');
          case 'reading-time': return b.frontmatter.readingTime - a.frontmatter.readingTime;
          default: return b.frontmatter.date.localeCompare(a.frontmatter.date);
        }
      });
  }, [posts, searchQuery, sortBy, category]);

  function reset() {
    setSearchQuery('');
    setCategory('');
    setSortBy('date-desc');
  }

  return (
    <>
      <div className="mb-6 border border-line bg-surface p-3 sm:p-4">
        <div className="flex flex-col gap-3 md:flex-row">
          <BlogSearch searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <label className="flex flex-col sm:flex-row sm:items-center">
            <span className="sr-only">Artikel nach Thema filtern</span>
            <select
              aria-label="Artikel nach Thema filtern"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="w-full border border-line bg-canvas px-3 py-2.5 font-mono text-xs text-fg transition-colors focus:border-accent focus:outline-none sm:min-w-[180px]"
            >
              <option value="">{activeTopic ? 'Alle Unterthemen' : 'Alle Kategorien'}</option>
              {categories.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </label>
          <BlogFilter sortBy={sortBy} onSortChange={setSortBy} />
        </div>
        <div className="mt-3 flex min-h-7 flex-wrap items-center justify-between gap-2 px-1">
          <p role="status" aria-live="polite" className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            {result.length === posts.length ? `${posts.length} Artikel` : `${result.length} von ${posts.length} Artikeln`}
          </p>
          {(category || searchQuery || sortBy !== 'date-desc') && (
            <button type="button" onClick={reset} className="px-2 py-1 text-sm text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-accent">
              Zurücksetzen
            </button>
          )}
        </div>
      </div>
      {result.length ? <PostList posts={result} topics={topics} /> : (
        <div className="border border-dashed border-line px-6 py-16 text-center">
          <p className="text-lg text-fg">Keine Artikel gefunden.</p>
          <p className="mt-2 text-sm text-muted">Versuche es mit einem anderen Suchbegriff oder Thema.</p>
          <button type="button" onClick={reset} className="mt-5 border border-accent px-4 py-2 text-sm text-accent hover:bg-accent hover:text-canvas focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            Alle Artikel anzeigen
          </button>
        </div>
      )}
    </>
  );
}
