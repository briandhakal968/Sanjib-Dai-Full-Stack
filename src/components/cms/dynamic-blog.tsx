/**
 * Dynamic blog listing from CMS
 * @module Components/CMS/DynamicBlog
 * @description Blog listing page rendered from CMS data with card grid layout,
 * category filter, search functionality, and pagination.
 */

'use client';

import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { BlogPost, BlogCategory } from '@/types/blog';
import type { PaginationMeta } from '@/types/common';
import { BlogCard } from '@/components/features/blog/blog-card';
import { Pagination } from '@/components/ui/pagination';
import { Input } from '@/components/ui/input';
import { LoadingState } from '@/components/ui/loading-state';
import { ErrorState } from '@/components/ui/error-state';
import { EmptyState } from '@/components/ui/empty-state';
import { Search, FileText, Filter } from 'lucide-react';

export interface DynamicBlogProps {
  /** @description Array of blog posts */
  posts: BlogPost[];
  /** @description Available categories for filtering */
  categories: BlogCategory[];
  /** @description Pagination metadata */
  pagination: PaginationMeta;
  /** @description Whether data is loading */
  isLoading?: boolean;
  /** @description Error object if data fetch failed */
  error?: Error | null;
  /** @description Callback when page changes */
  onPageChange?: (page: number) => void;
  /** @description Callback when category filter changes */
  onCategoryChange?: (slug: string | null) => void;
  /** @description Callback when search query changes */
  onSearch?: (query: string) => void;
  /** @description Additional class names */
  className?: string;
}

/**
 * Dynamic blog listing component with card grid, category filtering,
 * search, and pagination. Supports both client-side filtering and
 * server-driven filtering via callbacks.
 */
export function DynamicBlog({
  posts,
  categories,
  pagination,
  isLoading = false,
  error = null,
  onPageChange,
  onCategoryChange,
  onSearch,
  className,
}: DynamicBlogProps): ReactNode {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategoryClick = useCallback(
    (slug: string | null): void => {
      setActiveCategory(slug);
      onCategoryChange?.(slug);
    },
    [onCategoryChange],
  );

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const value = e.target.value;
      setSearchQuery(value);
      onSearch?.(value);
    },
    [onSearch],
  );

  const handleClearSearch = useCallback((): void => {
    setSearchQuery('');
    onSearch?.('');
  }, [onSearch]);

  const filteredPosts = useMemo(() => {
    let result = posts;
    if (activeCategory) {
      result = result.filter((post) => post.category.slug === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (post) =>
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.tags.some((tag) => tag.toLowerCase().includes(q)),
      );
    }
    return result;
  }, [posts, activeCategory, searchQuery]);

  if (isLoading) {
    return (
      <div className={cn('space-y-6', className)}>
        <div className="flex gap-4">
          <LoadingState variant="skeleton" skeletonType="card" skeletonCount={3} />
        </div>
        <LoadingState variant="skeleton" skeletonType="card" skeletonCount={3} />
      </div>
    );
  }

  if (error) {
    return <ErrorState message="Failed to load blog posts." error={error} className={className} />;
  }

  if (posts.length === 0) {
    return (
      <EmptyState
        icon={<FileText className="h-12 w-12" />}
        title="No blog posts yet"
        description="Check back later for new articles and updates."
        className={className}
      />
    );
  }

  return (
    <div className={cn('space-y-8', className)}>
      {/* Search and filter bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 max-w-md">
          <Input
            id="blog-search"
            type="search"
            placeholder="Search posts..."
            leftIcon={<Search className="h-4 w-4" />}
            clearable
            value={searchQuery}
            onChange={handleSearch}
            onClear={handleClearSearch}
            aria-label="Search blog posts"
          />
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Blog category filter">
            <Filter className="h-4 w-4 text-gray-400" aria-hidden="true" />
            <button
              type="button"
              onClick={() => handleCategoryClick(null)}
              className={cn(
                'rounded-full px-3 py-1 text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                activeCategory === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
              )}
              aria-pressed={activeCategory === null}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.slug)}
                className={cn(
                  'rounded-full px-3 py-1 text-sm font-medium transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
                  activeCategory === cat.slug
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
                )}
                aria-pressed={activeCategory === cat.slug}
              >
                {cat.name} ({cat.postCount})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results count */}
      <p className="font-medium text-sm text-gray-500" role="status" aria-live="polite">
        {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} found
      </p>

      {/* Blog grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Search className="h-10 w-10" />}
          title="No matching posts"
          description={`No results found for "${searchQuery}". Try a different search term.`}
          size="sm"
        />
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <Pagination
          currentPage={pagination.page}
          totalPages={pagination.totalPages}
          onPageChange={(page) => onPageChange?.(page)}
          totalItems={pagination.total}
          pageSize={pagination.limit}
        />
      )}
    </div>
  );
}
