import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { generateNextSeo } from 'next-seo/pages';
import { getPostsByTag, getTagPages } from '../../../lib/blog';
import { findTagBySlug } from '../../../lib/blog-tags';
import ArticleBrowser from '@/components/blog/ArticleBrowser';
import TopicNavigation, { getTopicDesign, type BlogTopic } from '@/components/blog/TopicNavigation';
import ToolsLink from '@/components/blog/ToolsLink';
import { FiArrowUpRight, FiArrowDown, FiBookOpen } from 'react-icons/fi';
import { Container, Eyebrow } from '@/components/home/primitives';
import { ogImageUrl } from '@/lib/og-image';
import { jsonLd, SITE_URL, WEBSITE_ID } from '@/lib/schema';
import type { LatestBlogPost } from '../../../lib/blog';
import { withBlogPreviews } from '../../../lib/blog-overview';

interface Props {
  tag: { name: string; slug: string; intro: string };
  posts: LatestBlogPost[];
  topics: BlogTopic[];
}

/** Themenseite: alle Artikel zu einem Tag, mit kurzer Einleitung */
export default function BlogTagPage({ tag, posts, topics }: Props) {
  const url = `${SITE_URL}/blog/tag/${tag.slug}`;
  const title = `${tag.name}: Artikel und Anleitungen`;
  const design = getTopicDesign(tag.slug);
  const Icon = design?.icon ?? FiBookOpen;
  const starters = design?.starters.flatMap((item) => {
    const post = posts.find((entry) => entry.slug === item.slug);
    return post ? [{ post, label: item.label }] : [];
  }) ?? [];

  return (
    <>
      <Head>
        {generateNextSeo({
          title,
          description: tag.intro,
          canonical: url,
          robotsProps: {
            maxImagePreview: 'large',
            maxSnippet: -1,
            maxVideoPreview: -1,
          },
          openGraph: {
            type: 'website',
            url,
            title,
            description: tag.intro,
            images: [
              {
                url: ogImageUrl({ title: tag.name, subtitle: 'Artikel und Anleitungen', baseUrl: SITE_URL }),
                width: 1200,
                height: 630,
                alt: title,
                type: 'image/png',
              },
            ],
            siteName: 'Achim Sommer Blog',
          },
        })}
      </Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': url,
            url,
            name: title,
            description: tag.intro,
            inLanguage: 'de-DE',
            isPartOf: { '@id': WEBSITE_ID },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: posts.map((post, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: `${SITE_URL}/blog/${post.slug}`,
                name: post.frontmatter.title,
              })),
            },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Startseite', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
              { '@type': 'ListItem', position: 3, name: tag.name, item: url },
            ],
          }),
        }}
      />
      <header className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,#ff6a2b0d,transparent_60%)]" aria-hidden="true" />
        <Container className="relative pb-10 pt-28 sm:pb-14 sm:pt-36">
          <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            <Link href="/" className="transition-colors hover:text-fg focus-visible:outline focus-visible:outline-accent">Startseite</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog" className="transition-colors hover:text-fg focus-visible:outline focus-visible:outline-accent">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="text-muted">{tag.name}</span>
          </nav>
          <div className="mt-8 grid items-center gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:gap-16">
            <div className="min-w-0">
              <Eyebrow index="01">Themenschwerpunkt</Eyebrow>
              <h1 className="mt-3 break-words text-[clamp(2.4rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-fg">
                {tag.name}<span aria-hidden="true" className="text-accent">.</span>
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">{tag.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a href="#artikel" className="inline-flex items-center gap-2 bg-fg px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  Alle {posts.length} Artikel <FiArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/blog" className="inline-flex items-center gap-2 border border-[#3b3531] px-5 py-3 text-sm text-fg transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  Blog entdecken <FiArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hidden border border-[#3c2b21] bg-surface p-8 text-center md:block" aria-hidden="true">
              <div className="mx-auto flex h-24 w-24 items-center justify-center border border-accent/30 bg-[#21150e] lg:h-32 lg:w-32">
                <Icon className="h-12 w-12 text-accent lg:h-16 lg:w-16" />
              </div>
              <span className="mt-4 block font-mono text-[10px] uppercase tracking-[0.16em] text-faint">{posts.length} Beiträge</span>
            </div>
          </div>
        </Container>
      </header>

      {starters.length > 0 && (
        <section aria-labelledby="starters-heading" className="border-b border-line">
          <Container className="py-10 sm:py-12">
            <Eyebrow index="02">Lesepfad</Eyebrow>
            <h2 id="starters-heading" className="mt-3 text-2xl font-medium tracking-[-0.03em] text-fg sm:text-3xl">Hier startest du.</h2>
            <p className="mt-2 max-w-3xl leading-relaxed text-muted">{design?.starterIntro}</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-3">
              {starters.map(({ post, label }) => (
                <li key={post.slug} className="flex min-w-0">
                  <Link href={`/blog/${post.slug}`} className="group flex w-full flex-col border border-line bg-surface p-5 transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-6">
                    <span className="flex items-start justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                      {label}
                      <FiArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 text-xl font-medium leading-snug tracking-tight text-fg transition-colors group-hover:text-accent">{post.frontmatter.title}</h3>
                    <span className="mt-2 flex-1 text-[14px] leading-relaxed text-muted">{post.frontmatter.description}</span>
                    <span className="mt-5 font-mono text-[11px] text-faint">{post.frontmatter.readingTime} Min. Lesezeit</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section id="artikel" aria-labelledby="articles-heading" className="scroll-mt-24">
        <Container className="py-10 sm:py-14">
          <Eyebrow index={starters.length ? '03' : '02'}>Archiv</Eyebrow>
          <h2 id="articles-heading" className="mb-6 mt-3 text-2xl font-medium tracking-[-0.03em] text-fg sm:text-3xl">Alle Artikel zu {tag.name}</h2>
          <ArticleBrowser key={tag.slug} posts={posts} topics={topics} activeTopic={tag.name} />
        </Container>
      </section>

      <section aria-labelledby="other-topics-heading" className="border-t border-line">
        <Container className="py-10 sm:py-14">
          <Eyebrow>Weiterlesen</Eyebrow>
          <h2 id="other-topics-heading" className="mb-6 mt-3 text-2xl font-medium tracking-[-0.03em] text-fg sm:text-3xl">Weitere Themen entdecken.</h2>
          <TopicNavigation topics={topics} active={tag.slug} />
          <div className="mt-8"><ToolsLink /></div>
        </Container>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getTagPages().map((tag) => ({ params: { tag: tag.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const tag = findTagBySlug(String(params?.tag));
  if (!tag) return { notFound: true };

  return {
    props: {
      tag: { name: tag.name, slug: tag.slug, intro: tag.intro },
      posts: withBlogPreviews(getPostsByTag(tag.name)),
      topics: getTagPages().map(({ name, slug, count }) => ({ name, slug, count })),
    },
  };
};
