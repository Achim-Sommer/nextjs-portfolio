import { GetStaticPaths, GetStaticProps } from 'next';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { ParsedUrlQuery } from 'querystring';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getCompiledMDX, type ArticleHeading } from '../../lib/mdx-cache';
import dynamic from 'next/dynamic';
import { getAllPosts, getRelatedPosts, getTagLinks, toDateString, type BlogListItem, type LatestBlogPost } from '../../lib/blog';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArticleShare } from '@/components/ui/article-share';
import { getBlogImages } from '../../lib/blog-images';
import Image from 'next/image';
import Head from 'next/head';
import { generateNextSeo } from 'next-seo/pages';
import { jsonLd, personRef, SITE_URL, WEBSITE_ID } from '@/lib/schema';
import Figure from '@/components/mdx/Figure';
import MdxLink from '@/components/mdx/MdxLink';
import ReadingProgress from '@/components/blog/ReadingProgress';
import ArticleAuthor from '@/components/blog/ArticleAuthor';
import ArticleVideoRecommendation from '@/components/blog/ArticleVideoRecommendation';
import BlogCover from '@/components/blog/BlogCover';
import { FiArrowUpRight } from 'react-icons/fi';
import { TableOfContents } from '@/components/TableOfContents';
import { Container } from '@/components/home/primitives';
import { BreakEvenTabelle, ErsparnisTabelle, LaufzeitTabelle } from '@/components/mdx/PreisTabellen';

// Dynamische Imports für MDX-Komponenten
const CodeBlock = dynamic(() => import('@/components/CodeBlock'), {
  loading: () => <div className="my-7 h-24 border border-line bg-[#0d0d0c]" />
});
const BlogZapHosting = dynamic(() => import('@/components/BlogZapHosting'));
const FloatingZapAd = dynamic(() => import('@/components/FloatingZapAd'));
const Tip = dynamic(() => import('../../src/components/Tip'));
const ZapHostingCta = dynamic(() => import('@/components/ZapHostingCta'));
const RamRechner = dynamic(() => import('@/components/mdx/RamRechner'));
const HomeServerCostCalculator = dynamic(() => import('@/components/mdx/HomeServerCostCalculator'));
const RamTabelle = dynamic(() => import('@/components/mdx/RamTabelle'));
const BreakEvenChart = dynamic(() => import('@/components/mdx/BreakEvenChart'), {
  loading: () => <div className="my-10 h-[520px] border border-line bg-surface" />
});

interface FrontMatter {
  title: string;
  description: string;
  date: string;
  lastModified?: string;
  tags: string[];
  readingTime?: number;
  featured?: boolean;
}

type RelatedPost = LatestBlogPost;

interface BlogPostProps {
  frontMatter: FrontMatter;
  mdxSource: MDXRemoteSerializeResult;
  headings: ArticleHeading[];
  slug: string;
  relatedPosts: RelatedPost[];
  tagLinks: { name: string; href: string | null }[];
  /** Erstes Bild im Artikel (absolute URL) für die strukturierten Daten */
  leadImage: string | null;
  images: ReturnType<typeof getBlogImages>;
}

interface IParams extends ParsedUrlQuery {
  slug: string;
}

const components = {
  pre: (props: any) => {
    const codeString = props.children?.props?.children;
    if (typeof codeString === 'string') {
      const language = /language-(\w+)/.exec(props.children?.props?.className || '')?.[1];
      return <CodeBlock language={language}>{codeString}</CodeBlock>;
    }
    return <pre {...props} />;
  },
  a: MdxLink,
  Figure,
  Tip: Tip,
  ZapHostingCta: ZapHostingCta,
  RamRechner,
  HomeServerCostCalculator,
  RamTabelle,
  BreakEvenChart,
  BreakEvenTabelle,
  ErsparnisTabelle,
  LaufzeitTabelle,
};

// Redaktionell sinnvolle nächste Schritte zuerst; danach ähnliche Themen aus dem Tag-Matching.
const RELATED_PRIORITY: Record<string, string[]> = {
  'zap-hosting-lifetime': ['server-auf-raten-kaufen', 'zapx-pass', 'server-zuhause-oder-mieten'],
  'server-auf-raten-kaufen': ['zap-hosting-lifetime', 'zapx-pass', 'vserver-vs-dedicated-server'],
  'zapx-pass': ['zap-hosting-lifetime', 'server-auf-raten-kaufen', 'server-zuhause-oder-mieten'],
  'server-zuhause-oder-mieten': ['zap-hosting-lifetime', 'vserver-vs-dedicated-server', 'wie-viel-ram-braucht-mein-server'],
  'mehrere-gameserver-auf-einem-vserver': ['wie-viel-ram-braucht-mein-server', 'vserver-vs-dedicated-server', 'server-zuhause-oder-mieten'],
  'wie-viel-ram-braucht-mein-server': ['mehrere-gameserver-auf-einem-vserver', 'vserver-vs-dedicated-server', 'server-zuhause-oder-mieten'],
  'vserver-vs-dedicated-server': ['wie-viel-ram-braucht-mein-server', 'server-zuhause-oder-mieten', 'zap-hosting-lifetime'],
  'hytale-server-mieten': ['hytale-server-linux-installieren-debian-ubuntu', 'wie-viel-ram-braucht-mein-server', 'zap-hosting-lifetime'],
  'hytale-server-linux-installieren-debian-ubuntu': ['hytale-server-mieten', 'linux-vserver-absichern', 'mehrere-gameserver-auf-einem-vserver'],
  'coolify-installation': ['coolify-erfahrungen-im-betrieb', 'docker-installation-linux', 'uptime-kuma-installieren'],
  'coolify-erfahrungen-im-betrieb': ['coolify-installation', 'uptime-kuma-installieren', 'docker-installation-linux'],
  'docker-installation-linux': ['portainer-installation-linux-docker-management', 'coolify-installation', 'linux-vserver-absichern'],
  'portainer-installation-linux-docker-management': ['docker-installation-linux', 'coolify-installation', 'uptime-kuma-installieren'],
  'minecraft-server-mieten': ['wie-viel-ram-braucht-mein-server', 'mehrere-gameserver-auf-einem-vserver', 'zap-hosting-lifetime'],
  'palworld-server-mieten': ['wie-viel-ram-braucht-mein-server', 'mehrere-gameserver-auf-einem-vserver', 'zap-hosting-lifetime'],
  'ark-server-mieten': ['mehrere-gameserver-auf-einem-vserver', 'wie-viel-ram-braucht-mein-server', 'vserver-vs-dedicated-server'],
  'fivem-server-mieten': ['mehrere-gameserver-auf-einem-vserver', 'vserver-vs-dedicated-server', 'wie-viel-ram-braucht-mein-server'],
  'ls25-server-mieten': ['mehrere-gameserver-auf-einem-vserver', 'vserver-vs-dedicated-server', 'wie-viel-ram-braucht-mein-server'],
  'rust-server-mieten': ['wie-viel-ram-braucht-mein-server', 'mehrere-gameserver-auf-einem-vserver', 'vserver-vs-dedicated-server'],
};

const FLOATING_AD_TAGS = new Set(['server-hosting', 'gameserver', 'self-hosting', 'linux', 'docker']);

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('de-DE', { year: 'numeric', month: 'long', day: 'numeric' });

export default function BlogPost({ frontMatter, mdxSource, headings, slug, relatedPosts, tagLinks, leadImage, images }: BlogPostProps) {
  const router = useRouter();
  const siteUrl = SITE_URL;
  // Kanonische URL ohne Query-Parameter (utm_* usw.)
  const currentUrl = `${siteUrl}/blog/${slug}`;
  const ogImage = new URL(images.preview, siteUrl).href;
  const modified = frontMatter.lastModified || frontMatter.date;
  const wasUpdated = modified !== frontMatter.date;
  const showFloatingAd = frontMatter.tags.some((tag) => FLOATING_AD_TAGS.has(tag.toLowerCase()));

  if (router.isFallback) {
    return <div className="min-h-screen" />;
  }

  return (
    <>
      <Head>
        {generateNextSeo({
          title: frontMatter.title,
          description: frontMatter.description,
          canonical: currentUrl,
          robotsProps: {
            maxImagePreview: 'large',
            maxSnippet: -1,
            maxVideoPreview: -1,
          },
          openGraph: {
            type: 'article',
            article: {
              publishedTime: frontMatter.date,
              modifiedTime: modified,
              authors: [siteUrl],
              tags: frontMatter.tags,
              section: frontMatter.tags?.[0] ?? 'Technology',
            },
            url: currentUrl,
            title: frontMatter.title,
            description: frontMatter.description,
            images: [
              {
                url: ogImage,
                width: 1200,
                height: images.height,
                alt: frontMatter.title,
                type: images.contentType,
              },
            ],
            siteName: 'Achim Sommer Blog',
          },
          additionalMetaTags: [
            {
              name: 'author',
              content: 'Achim Sommer',
            },
            {
              name: 'keywords',
              content: frontMatter.tags.join(', '),
            },
          ],
          additionalLinkTags: [
            {
              rel: 'alternate',
              type: 'application/rss+xml',
              href: `${siteUrl}/rss.xml`,
            },
          ],
        })}
      </Head>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            '@id': `${currentUrl}#article`,
            mainEntityOfPage: currentUrl,
            url: currentUrl,
            headline: frontMatter.title,
            description: frontMatter.description,
            image: leadImage ? [leadImage, ogImage] : [ogImage],
            datePublished: frontMatter.date,
            dateModified: modified,
            author: personRef,
            publisher: personRef,
            isPartOf: { '@id': WEBSITE_ID },
            inLanguage: 'de-DE',
            keywords: frontMatter.tags?.join(', '),
            isAccessibleForFree: true,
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
              { '@type': 'ListItem', position: 1, name: 'Startseite', item: siteUrl },
              { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteUrl}/blog` },
              { '@type': 'ListItem', position: 3, name: frontMatter.title, item: currentUrl },
            ],
          }),
        }}
      />
      <ReadingProgress key={`${slug}-progress`} targetId="article-content" />
      <article>
        <header className="border-b border-line">
          <Container className="blog-reading-shell pb-12 pt-28 sm:pb-16 sm:pt-36">
            <nav aria-label="Brotkrumen" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
              <Link href="/" className="transition-colors hover:text-fg">Startseite</Link>
              <span aria-hidden="true">/</span>
              <Link href="/blog" className="transition-colors hover:text-fg">Blog</Link>
              {tagLinks[0]?.href && (
                <>
                  <span aria-hidden="true">/</span>
                  <Link href={tagLinks[0].href} className="transition-colors hover:text-fg">{tagLinks[0].name}</Link>
                </>
              )}
            </nav>
            <p className="mt-7 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
              Notizen aus dem Serverraum
            </p>
            <h1 className="mt-4 max-w-4xl text-[clamp(2.1rem,5vw,3.9rem)] font-medium leading-[1.05] tracking-[-0.035em] text-fg">
              {frontMatter.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{frontMatter.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
              <span className="flex items-center gap-2">
                <Image src="/img/achim-sommer.jpg" alt="" width={400} height={500} sizes="32px" className="h-9 w-8 border border-line object-cover object-[center_30%]" />
                <span>von{' '}<Link href="/" rel="author" className="text-fg transition-colors hover:text-accent">Achim Sommer</Link></span>
              </span>
              <time dateTime={frontMatter.date}>{formatDate(frontMatter.date)}</time>
              {wasUpdated && (
                <span>
                  aktualisiert <time dateTime={modified}>{formatDate(modified)}</time>
                </span>
              )}
              <span>{frontMatter.readingTime} Min. Lesezeit</span>
            </div>

            {tagLinks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Themen">
                {tagLinks.map((tag) => (
                  <li key={tag.name}>
                    {tag.href ? (
                      <Link
                        href={tag.href}
                        className="inline-block border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-accent hover:text-fg"
                      >
                        {tag.name}
                      </Link>
                    ) : (
                      <span className="inline-block border border-line px-2.5 py-1 font-mono text-[11px] text-faint">{tag.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {images.cover && (
              <Image
                src={images.cover}
                alt=""
                width={1200}
                height={images.height}
                sizes="(max-width: 768px) 100vw, 896px"
                loading="eager"
                fetchPriority="high"
                className="mt-8 h-auto w-full max-w-4xl border border-line"
              />
            )}
          </Container>
        </header>

        <Container className="blog-reading-shell py-14 sm:py-20">
          <div className={headings.length > 0 ? 'blog-reading-grid lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-16' : ''}>
            <div className="blog-reading-copy min-w-0 max-w-[740px]">
              <TableOfContents key={`${slug}-mobile`} headings={headings} mobile />
              <div className="article [&_iframe]:aspect-video [&_iframe]:h-auto [&_iframe]:max-w-full" id="article-content">
                <MDXRemote {...mdxSource} components={components} />
              </div>
              <ArticleVideoRecommendation slug={slug} />
              <ArticleAuthor />

              {/* Pflichtangabe: Unter jedem Artikel steht Werbung mit Partnerlinks (ZAP-Hosting) */}
              <p className="mt-12 border-t border-line pt-5 text-sm text-faint">
                Dieser Artikel enthält Partnerlinks. Kaufst du darüber, erhalte ich eine Provision, für dich ändert
                sich am Preis nichts.
              </p>

              <div className="mt-8">
                <ArticleShare key={slug} url={currentUrl} title={frontMatter.title} />
              </div>

              {/* Zap-Hosting Werbung */}
              <BlogZapHosting />
            </div>

            {headings.length > 0 && (
              <aside className="hidden min-w-0 lg:block">
                <div className="sticky top-24">
                  <TableOfContents key={`${slug}-desktop`} headings={headings} />
                </div>
              </aside>
            )}
          </div>
        </Container>

        {relatedPosts.length > 0 && (
          <section aria-labelledby="related-articles-title" className="border-t border-line">
            <Container className="blog-related-shell py-16 sm:py-20">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Weiterlesen</p>
                  <h2 id="related-articles-title" className="mt-2 text-2xl font-medium tracking-[-0.025em] text-fg sm:text-3xl">Passende Artikel</h2>
                </div>
                <Link href="/blog" className="inline-flex min-h-10 items-center gap-2 text-sm text-muted transition-colors hover:text-accent focus-visible:outline focus-visible:outline-accent">
                  Alle Artikel <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="mt-8 grid gap-4 md:grid-cols-3">
                {relatedPosts.map((post) => (
                  <li key={post.slug} className="min-w-0">
                    <Link href={`/blog/${post.slug}`} className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition-colors duration-200 hover:border-accent focus-visible:outline focus-visible:outline-accent">
                      <BlogCover post={post} sizes="(min-width: 1800px) 30vw, (min-width: 768px) 31vw, 100vw" />
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                          <time dateTime={post.frontmatter.date}>{formatDate(post.frontmatter.date)}</time>
                          <span>{post.frontmatter.readingTime} Min.</span>
                        </div>
                        <h3 className="mt-3 text-lg font-medium leading-snug tracking-[-0.01em] text-fg transition-colors group-hover:text-accent">{post.frontmatter.title}</h3>
                        <p className="mb-5 mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.frontmatter.description}</p>
                        <span className="mt-auto inline-flex items-center gap-2 text-sm text-fg transition-colors group-hover:text-accent">Zum Artikel <FiArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}
      </article>
      {showFloatingAd && <FloatingZapAd key={`${slug}-floating-ad`} />}
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const files = fs.readdirSync(path.join(process.cwd(), 'content/blog'));
  const paths = files
    .filter(filename => filename.endsWith('.md'))
    .map(filename => ({
      params: {
        slug: filename.replace('.md', '')
      }
    }));

  return {
    paths,
    // Unbekannte Slugs werden serverseitig geprüft: echte 404 statt Ladeanzeige
    fallback: 'blocking'
  };
};

export const getStaticProps: GetStaticProps<BlogPostProps, IParams> = async ({ params }) => {
  if (!params?.slug) {
    return {
      notFound: true
    };
  }

  try {
    const { slug } = params;
    const filePath = path.join(process.cwd(), 'content/blog', `${slug}.md`);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data: frontMatter, content } = matter(fileContents);

    const { mdxSource, headings } = await getCompiledMDX(content);
    const fallbackRelated = getRelatedPosts(frontMatter.tags || [], slug, 3);
    const priority = RELATED_PRIORITY[slug] || [];
    const postsBySlug = priority.length > 0 ? new Map(getAllPosts().map((post) => [post.slug, post])) : new Map<string, BlogListItem>();
    const curated = priority.flatMap((id) => {
      const match = postsBySlug.get(id);
      return match && match.slug !== slug ? [match] : [];
    });
    const relatedPosts = [...new Map([...curated, ...fallbackRelated].map((post) => [post.slug, post])).values()].slice(0, 3)
      .map((post) => {
        const { preview, height } = getBlogImages(post.slug, post.frontmatter.title);
        return { ...post, previewImage: preview, previewHeight: height };
      });
    // Das Dateidatum taugt nicht als Änderungsdatum (jeder Deploy klont neu),
    // deshalb zählt nur lastModified aus dem Frontmatter
    const date = toDateString(frontMatter.date);
    const lastModified = toDateString(frontMatter.lastModified || frontMatter.date);
    const firstFigure = content.match(/<Figure[^>]*\ssrc="([^"]+)"/);

    return {
      props: {
        frontMatter: {
          title: frontMatter.title,
          description: frontMatter.description,
          tags: frontMatter.tags || [],
          featured: Boolean(frontMatter.featured),
          date,
          lastModified,
          readingTime: Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 200)),
        } as FrontMatter,
        mdxSource,
        headings,
        slug,
        relatedPosts,
        tagLinks: getTagLinks(frontMatter.tags || []),
        leadImage: firstFigure ? `${SITE_URL}${firstFigure[1]}` : null,
        images: getBlogImages(slug, frontMatter.title),
      },
      revalidate: 3600 // Revalidiere jede Stunde
    };
  } catch {
    return {
      notFound: true
    };
  }
};
