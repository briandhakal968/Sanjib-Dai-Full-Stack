/**
 * --------------------------------------------------------------------------
 * File Name: blog-list.tsx
 * Description: Blog post list component for Yakspirit Adventures. Renders a
 *              featured post and a responsive grid of remaining posts.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import { type JSX } from 'react';
import { BlogCard } from '@/components/features/blog/blog-card';
import { Badge } from '@/components/ui/badge';
import type { BlogPost, BlogCategory } from '@/types/blog';
import type { PaginationMeta } from '@/types/common';

export interface BlogListProps {
  /** Blog posts to display */
  posts: BlogPost[];
  /** Available blog categories */
  categories: BlogCategory[];
  /** Pagination metadata */
  pagination: PaginationMeta;
}

/**
 * Renders the blog listing with a featured post and category filters.
 */
export function BlogList({ posts, categories }: BlogListProps): JSX.Element {
  const featured = posts[0];
  const remaining = posts.slice(1);

  return (
    <div className="space-y-10">
      {/* Categories */}
      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Topics:</span>
          {categories.map((category) => (
            <Badge key={category.id} variant="outline" size="sm">
              {category.name}
            </Badge>
          ))}
        </div>
      )}

      {/* Featured post */}
      {featured && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-navy-900">Featured</h2>
          <BlogCard post={featured} variant="featured" />
        </section>
      )}

      {/* Post grid */}
      <section>
        <h2 className="mb-4 text-xl font-bold text-navy-900">Latest Articles</h2>
        {remaining.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No articles found.</p>
        )}
      </section>
    </div>
  );
}

BlogList.displayName = 'BlogList';
