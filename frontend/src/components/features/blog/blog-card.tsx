/**
 * Blog post card component
 * @module Components/Features/Blog/BlogCard
 * @description Card display for a single blog post featuring image,
 * category badge, title, excerpt, author info, date, reading time, and Read More link.
 */

'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { cn } from '@/lib/cn';
import { resolveMediaUrl } from '@/lib/utils';
import { Routes } from '@/constants/routes';
import type { BlogPost } from '@/types/blog';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar } from '@/components/ui/avatar';
import { Clock, ArrowRight } from 'lucide-react';

export interface BlogCardProps {
  /** @description Blog post data to render */
  post: BlogPost;
  /** @description Additional class names */
  className?: string;
  /** @description Visual variant of the card */
  variant?: 'default' | 'compact' | 'featured';
}

/**
 * Blog card component displaying a post preview.
 * Supports default, compact, and featured layout variants.
 *
 * @example
 * <BlogCard post={post} variant="featured" />
 */
export function BlogCard({ post, className, variant = 'default' }: BlogCardProps): ReactNode {
  const isFeatured = variant === 'featured';
  const isCompact = variant === 'compact';

  return (
    <Link
      href={Routes.BLOG_DETAIL(post.slug)}
      className={cn(
        'group block rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text focus-visible:ring-offset-2',
        className,
      )}
      aria-label={`Read article: ${post.title}`}
    >
      <Card
        variant="interactive"
        padding="none"
        className={cn(
          'overflow-hidden',
          isFeatured && 'sm:flex sm:flex-row',
        )}
      >
        {/* Featured image */}
        <div
          className={cn(
            'relative overflow-hidden bg-gray-100',
            isFeatured ? 'sm:h-auto sm:w-1/2' : 'h-48',
            isCompact && 'h-36',
          )}
        >
          {post.featuredImage?.url ? (
            <img
              src={resolveMediaUrl(post.featuredImage.url)}
              alt={post.featuredImage.alt ?? post.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-gray-300">
              <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          {/* Category badge */}
          {post.category && (
            <Badge
              variant="info"
              size="sm"
              className="absolute left-3 top-3"
            >
              {post.category.name}
            </Badge>
          )}
        </div>

        {/* Content */}
        <CardContent className={cn('flex flex-col gap-2', isFeatured ? 'sm:w-1/2 sm:p-6' : 'p-5')}>
          {/* Title */}
          <h3
            className={cn(
              'font-semibold text-gray-900 leading-tight transition-colors group-hover:text-yellow',
              isFeatured ? 'text-xl' : isCompact ? 'text-sm' : 'text-base',
            )}
          >
            {post.title}
          </h3>

          {/* Excerpt */}
          {!isCompact && (
            <p className="font-medium text-sm text-gray-600 line-clamp-2">
              {post.excerpt}
            </p>
          )}

          {/* Meta footer */}
          <div className="mt-auto flex items-center gap-3 pt-3 text-xs text-gray-500">
            {post.author && (
              <div className="flex items-center gap-1.5">
                <Avatar
                  src={post.author.avatar}
                  alt={post.author.name}
                  fallback={post.author.name.charAt(0)}
                  size="sm"
                />
                <span className="font-medium text-gray-700">{post.author.name}</span>
              </div>
            )}

            <span aria-hidden="true">·</span>

            <time dateTime={post.publishedAt}>
              {format(new Date(post.publishedAt), 'MMM d, yyyy')}
            </time>

            {post.readingTime > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {post.readingTime} min read
                </span>
              </>
            )}
          </div>

          {/* Read More */}
          {!isCompact && (
            <div className="mt-2 flex items-center gap-1 text-sm font-medium text-yellow opacity-0 transition-opacity group-hover:opacity-100">
              Read More
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
