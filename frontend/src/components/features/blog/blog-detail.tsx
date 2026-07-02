/**
 * --------------------------------------------------------------------------
 * File Name: blog-detail.tsx
 * Description: Blog post detail component for Yakspirit Adventures. Renders the
 *              article header, featured image, body content, author info,
 *              and a related posts grid.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import { type JSX } from 'react';
import { format } from 'date-fns';
import { Clock } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { resolveMediaUrl } from '@/lib/utils';
import type { BlogPost } from '@/types/blog';

export interface BlogDetailProps {
  /** Blog post to display */
  post: BlogPost;
}

/**
 * Renders a single blog post detail page.
 */
export function BlogDetail({ post }: BlogDetailProps): JSX.Element {
  return (
    <article className="mx-auto max-w-4xl">
      {/* Featured image */}
      {post.featuredImage?.url && (
        <div className="mb-6 overflow-hidden rounded-xl">
          <img
            src={resolveMediaUrl(post.featuredImage.url)}
            alt={post.featuredImage.alt ?? post.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {/* Meta info below image */}
      <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
        {post.author && (
          <div className="flex items-center gap-2">
            <Avatar
              src={post.author.avatar}
              alt={post.author.name}
              fallback={post.author.name.charAt(0)}
              size="sm"
            />
            <span className="font-medium text-gray-700">{post.author.name}</span>
          </div>
        )}
        <time dateTime={post.publishedAt}>
          {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
        </time>
        {post.readingTime > 0 && (
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {post.readingTime} min read
          </span>
        )}
      </div>

      {/* Content */}
      <div
        className="prose prose-lg max-w-none text-gray-700 prose-p:my-3 prose-headings:font-bold prose-h2:mt-6 prose-h2:mb-2 prose-h2:text-xl prose-h2:sm:text-2xl"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </article>
  );
}

BlogDetail.displayName = 'BlogDetail';
