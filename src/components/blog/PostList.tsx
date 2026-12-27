import Link from 'next/link';
import { FiArrowUpRight, FiClock } from 'react-icons/fi';
import type { LatestBlogPost } from '../../../lib/blog';
import BlogCover from './BlogCover';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
}

/** Kartenlayout mit frei zugänglichen Artikellinks und zugehörigen Themenseiten. */
export default function PostList({
  posts,
  topics,
}: {
  posts: LatestBlogPost[];
  topics: { name: string; slug: string }[];
}) {
  const topicLinks = new Map(topics.map((topic) => [topic.name, topic.slug]));

  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 min-[1800px]:grid-cols-4 min-[2800px]:grid-cols-5" data-blog-post-list>
      {posts.map((post) => {
        const { frontmatter } = post;
        return (
          <li key={post.slug} className="flex min-w-0 flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-[#48413d]">
            <article className="flex h-full flex-col">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-1 flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
              >
                <BlogCover post={post} sizes="(min-width: 2800px) 18vw, (min-width: 1800px) 22vw, (min-width: 1280px) 31vw, (min-width: 768px) 48vw, 95vw" />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 font-mono text-[11px] tracking-wide text-faint">
                    <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
                    <span className="inline-flex items-center gap-1.5">
                      <FiClock className="h-3.5 w-3.5" aria-hidden="true" />
                      {frontmatter.readingTime} Min. Lesezeit
                    </span>
                  </div>
                  <h3 className="mt-4 break-words text-[1.28rem] font-medium leading-[1.23] tracking-[-0.02em] text-fg transition-colors group-hover:text-accent sm:text-[1.4rem]">
                    {frontmatter.title}
                  </h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{frontmatter.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg">
                    Artikel lesen
                    <FiArrowUpRight className="h-3.5 w-3.5 text-accent transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
              {Boolean(frontmatter.tags?.length) && (
                <ul className="flex flex-wrap gap-1.5 border-t border-line px-5 py-3.5 sm:px-6" aria-label="Themen des Artikels">
                  {frontmatter.tags?.map((tag) => {
                    const slug = topicLinks.get(tag);
                    const classes = 'inline-flex border border-[#302d2a] px-2 py-1 font-mono text-[10px] leading-snug text-muted';
                    return (
                      <li key={tag}>
                        {slug ? (
                          <Link href={`/blog/tag/${slug}`} className={`${classes} transition-colors hover:border-accent hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}>
                            {tag}
                          </Link>
                        ) : (
                          <span className={classes}>{tag}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
