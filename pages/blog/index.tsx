import { GetStaticProps } from 'next';
import { getAllPosts, getTagPages } from '../../lib/blog';
import { jsonLd, SITE_URL, WEBSITE_ID } from '@/lib/schema';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import Link from 'next/link';
import { ogImageUrl } from '@/lib/og-image';
import ArticleBrowser from '@/components/blog/ArticleBrowser';
import BlogCover from '@/components/blog/BlogCover';
import TopicNavigation, { type BlogTopic } from '@/components/blog/TopicNavigation';
import ToolsLink from '@/components/blog/ToolsLink';
import { Container, Eyebrow } from '@/components/home/primitives';
import Head from 'next/head';
import { generateNextSeo } from 'next-seo/pages';
import type { LatestBlogPost } from '../../lib/blog';
import { withBlogPreviews } from '../../lib/blog-overview';
import styles from '../../styles/BlogIndex.module.css';

interface Props {
  posts: LatestBlogPost[];
  topics: BlogTopic[];
}

const BLOG_TITLE = 'IT-Blog: Gameserver, Linux, Self-Hosting & Webentwicklung';
const BLOG_DESCRIPTION =
  'Praxiswissen von Achim Sommer zu Gameservern, Linux, Docker, KI, IT-Sicherheit, Microsoft 365 und Webentwicklung. Mit kostenlosen Server-Rechnern.';

export default function Blog({ posts, topics }: Props) {
  const siteUrl = SITE_URL;
  const currentUrl = `${siteUrl}/blog`;

  const featuredPost = posts.find((post) => post.frontmatter.featured) ?? posts[0];

  return (
    <>
      <Head>
        {generateNextSeo({
          title: BLOG_TITLE,
          description: BLOG_DESCRIPTION,
          canonical: currentUrl,
          robotsProps: {
            maxImagePreview: 'large',
            maxSnippet: -1,
            maxVideoPreview: -1,
          },
          openGraph: {
            type: 'website',
            url: currentUrl,
            title: BLOG_TITLE,
            description: BLOG_DESCRIPTION,
            images: [
              {
                url: ogImageUrl({
                  title: 'Blog',
                  subtitle: 'Gameserver, Linux und Self-Hosting',
                  baseUrl: siteUrl,
                }),
                width: 1200,
                height: 630,
                alt: 'Achim Sommer Blog',
                type: 'image/png',
              },
            ],
            siteName: 'Achim Sommer Blog',
          },
          twitter: {
            handle: '@achimsommer',
            site: '@achimsommer',
            cardType: 'summary_large_image',
          },
          additionalMetaTags: [
            {
              name: 'author',
              content: 'Achim Sommer',
            },
            {
              name: 'keywords',
              content: topics.map((topic) => topic.name).join(', '),
            },
          ],
        })}
      </Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          '@id': currentUrl,
          url: currentUrl,
          name: BLOG_TITLE,
          description: BLOG_DESCRIPTION,
          inLanguage: 'de-DE',
          isPartOf: { '@id': WEBSITE_ID },
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: posts.map((post, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${siteUrl}/blog/${post.slug}`,
              name: post.frontmatter.title,
            })),
          },
        }) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Startseite', item: siteUrl },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: currentUrl },
          ],
        }) }}
      />
      <header className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_5%,#ff6a2b0d,transparent_55%)]" aria-hidden="true" />
        <Container className={`relative pb-10 pt-28 sm:pb-14 sm:pt-36 ${styles.heroContainer}`}>
          <div className={`grid items-center gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:gap-16 ${styles.heroGrid}`}>
            <div className="min-w-0">
              <Eyebrow index="01">Blog / Wissen</Eyebrow>
              <h1 className={`mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-fg ${styles.heroTitle}`}>
                Anleitungen aus dem IT&#8209;Alltag<span className="text-accent">.</span>
              </h1>
              <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-muted ${styles.heroIntro}`}>
                Praxiswissen zu Gameservern, Linux, Self-Hosting, KI, IT-Sicherheit, Microsoft 365 und Webentwicklung.
                Mit Anleitungen und Tools, die du direkt nutzen kannst.
              </p>
              <div className={`mt-7 flex flex-wrap gap-3 ${styles.heroActions}`}>
                <a href="#artikel" className="inline-flex items-center gap-2 bg-fg px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  Alle Artikel <FiArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link href="/blog/tools" className="inline-flex items-center gap-2 border border-[#3b3531] px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  Tools &amp; Rechner <FiArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>

              <dl className={`mt-9 flex flex-wrap items-end gap-x-8 gap-y-4 sm:gap-x-10 ${styles.heroStats}`}>
                {[
                  { label: 'Artikel', value: posts.length },
                  { label: 'Themen', value: topics.length },
                  { label: 'Minuten Lesestoff', value: posts.reduce((acc, post) => acc + (post.frontmatter.readingTime || 0), 0) },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.13em] text-faint">{stat.label}</dt>
                    <dd className="mt-1 text-[1.8rem] font-medium tracking-[-0.03em] text-fg">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {featuredPost && (
              <section aria-label="Empfohlener Artikel" className="min-w-0 self-stretch">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className={`group relative flex h-full flex-col overflow-hidden border border-line bg-surface outline-none transition-colors hover:border-accent focus-visible:ring-2 focus-visible:ring-accent ${styles.featuredCard}`}
                >
                  <span className="absolute inset-x-0 top-0 z-10 h-px bg-accent/70" aria-hidden="true" />
                  <BlogCover post={featuredPost} sizes="(min-width: 1280px) 48vw, 95vw" eager />
                  <div className={`flex flex-1 flex-col p-5 sm:p-6 ${styles.featuredContent}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                      <span className="text-accent">Empfehlung</span>
                      <span className="text-faint">{featuredPost.frontmatter.readingTime} Min. Lesezeit</span>
                    </div>
                    <h2 className={`mt-3 text-2xl font-medium leading-tight tracking-[-0.03em] text-fg transition-colors group-hover:text-accent sm:text-[1.7rem] ${styles.featuredTitle}`}>
                      {featuredPost.frontmatter.title}
                    </h2>
                    <p className={`mt-3 flex-1 text-[15px] leading-relaxed text-muted ${styles.featuredDescription}`}>{featuredPost.frontmatter.description}</p>
                    <span className={`mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg ${styles.featuredCta}`}>
                      Artikel lesen <FiArrowUpRight className="h-4 w-4 text-accent transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </section>
            )}
          </div>
        </Container>
      </header>

      <section aria-labelledby="topics-heading" className="border-b border-line">
        <Container className="py-10 sm:py-14">
          <div className="mb-6">
            <Eyebrow index="02">Themen</Eyebrow>
            <h2 id="topics-heading" className="mt-3 text-2xl font-medium tracking-[-0.03em] text-fg sm:text-3xl">Was interessiert dich?</h2>
          </div>
          <TopicNavigation topics={topics} />
          <div className="mt-8"><ToolsLink /></div>
        </Container>
      </section>

      <section id="artikel" aria-labelledby="articles-heading" className="scroll-mt-24">
        <Container className="py-10 sm:py-14">
          <div className="mb-6">
            <Eyebrow index="03">Archiv</Eyebrow>
            <h2 id="articles-heading" className="mt-3 text-2xl font-medium tracking-[-0.03em] text-fg sm:text-3xl">Alle Artikel</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">Suche nach Anleitungen oder filtere das Archiv nach Themen.</p>
          </div>
          <ArticleBrowser posts={posts} topics={topics} />
        </Container>
      </section>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: {
    posts: withBlogPreviews(getAllPosts()),
    topics: getTagPages().map(({ name, slug, count }) => ({ name, slug, count })),
  },
});
