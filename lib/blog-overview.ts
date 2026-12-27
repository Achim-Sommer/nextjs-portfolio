import { getBlogImages } from './blog-images';
import type { BlogListItem, LatestBlogPost } from './blog';

/** Vorschaubilder für die redaktionellen Übersichten werden serverseitig aufgelöst. */
export function withBlogPreviews(posts: BlogListItem[]): LatestBlogPost[] {
  return posts.map((post) => {
    const { preview, height } = getBlogImages(post.slug, post.frontmatter.title);
    return { ...post, previewImage: preview, previewHeight: height };
  });
}
