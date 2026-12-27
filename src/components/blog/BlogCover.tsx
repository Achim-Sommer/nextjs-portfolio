import Image from 'next/image';
import { useState } from 'react';
import { FiFileText } from 'react-icons/fi';
import type { LatestBlogPost } from '../../../lib/blog';

/** Ein einheitliches Bildformat; bei einer nicht erreichbaren Datei bleibt die Karte nutzbar. */
export default function BlogCover({
  post,
  sizes,
  eager = false,
}: {
  post: LatestBlogPost;
  sizes: string;
  eager?: boolean;
}) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border-b border-line bg-gradient-to-br from-surface to-[#20140f]" aria-hidden="true">
      {unavailable ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-faint">
          <FiFileText className="h-7 w-7 text-accent" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em]">Blog / Tutorial</span>
        </div>
      ) : (
        <Image
          src={post.previewImage}
          alt=""
          width={1200}
          height={post.previewHeight}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          unoptimized={post.previewImage.startsWith('/api/og')}
          onError={() => setUnavailable(true)}
          className={`h-full w-full bg-canvas ${post.previewHeight === 675 ? "object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.025]" : "object-contain"}`}
        />
      )}
    </div>
  );
}
