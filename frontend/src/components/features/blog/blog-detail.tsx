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
import Link from 'next/link';
import { format } from 'date-fns';
import { Clock, ArrowLeft } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { BlogCard } from '@/components/features/blog/blog-card';
import { Routes } from '@/constants/routes';
import type { BlogPost } from '@/types/blog';

export interface BlogDetailProps {
  /** Blog post to display */
  post: BlogPost;
  /** Related posts to show at the bottom */
  relatedPosts: BlogPost[];
}

/**
 * Renders a single blog post detail page.
 */
export function BlogDetail({ post, relatedPosts }: BlogDetailProps): JSX.Element {
  return (
    <article className="mx-auto max-w-4xl">
      {/* Back link */}
      <Link
        href={Routes.BLOG}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-navy-700 hover:text-navy-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Blog
      </Link>

      {/* Header */}
      <header className="mb-8">
        {post.category && (
          <Badge variant="info" size="sm" className="mb-3">
            {post.category.name}
          </Badge>
        )}
        <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl">{post.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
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
      </header>

      {/* Featured image */}
      {post.featuredImage?.url && (
        <div className="mb-10 overflow-hidden rounded-xl">
          <img
            src={post.featuredImage.url}
            alt={post.featuredImage.alt ?? post.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div
        className="prose prose-lg max-w-none text-gray-700"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="mt-10 flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Tags:</span>
          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline" size="sm">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      {/* Related posts */}
      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-gray-200 pt-10">
          <h2 className="mb-6 text-2xl font-bold text-navy-900">Related Articles</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosts.map((related) => (
              <BlogCard key={related.id} post={related} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

BlogDetail.displayName = 'BlogDetail';
