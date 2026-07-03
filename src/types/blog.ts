/**
 * Blog and content type definitions
 * @module Types/Blog
 * @description Interfaces for blog posts, categories, authors, and search functionality
 */

import type { MediaItem, PaginationMeta } from './common';

/** SEO metadata for blog posts */
export interface SEOData {
  /** Meta title for search engines */
  title: string;
  /** Meta description for search engines */
  description: string;
  /** Array of SEO keywords */
  keywords: string[];
  /** Open Graph image URL */
  ogImage?: string;
  /** Open Graph content type */
  ogType?: string;
  /** Canonical URL for the page */
  canonicalUrl?: string;
  /** Whether search engines should index this page */
  noIndex?: boolean;
  /** JSON-LD structured data */
  schema?: Record<string, unknown>;
}

/** Blog post category */
export interface BlogCategory {
  /** Unique category identifier */
  id: string;
  /** Display name of the category */
  name: string;
  /** URL-friendly category slug */
  slug: string;
  /** Optional category description */
  description?: string;
  /** Number of posts in this category */
  postCount: number;
}

/** Blog post author information */
export interface BlogAuthor {
  /** Unique author identifier */
  id: string;
  /** Author's display name */
  name: string;
  /** URL to author avatar image */
  avatar?: string;
  /** Author biography */
  bio?: string;
}

/** Full blog post entity */
export interface BlogPost {
  /** Unique post identifier */
  id: string;
  /** Post display title */
  title: string;
  /** URL-friendly slug */
  slug: string;
  /** Short excerpt/summary for previews */
  excerpt: string;
  /** Full post content (HTML or Markdown) */
  content: string;
  /** Featured/card image for the post */
  featuredImage: MediaItem;
  /** Post category */
  category: BlogCategory;
  /** Array of associated tags */
  tags: string[];
  /** Post author */
  author: BlogAuthor;
  /** ISO 8601 publication date */
  publishedAt: string;
  /** ISO 8601 last update date */
  updatedAt: string;
  /** Publication status */
  status: 'draft' | 'published' | 'archived';
  /** SEO metadata */
  seo: SEOData;
  /** Estimated reading time in minutes */
  readingTime: number;
}

/** Blog search/filter parameters */
export interface BlogSearchParams {
  /** Filter by category slug */
  category?: string;
  /** Filter by tag name */
  tag?: string;
  /** Free-text search query */
  query?: string;
  /** Page number for pagination */
  page?: number;
  /** Items per page */
  limit?: number;
  /** Sort field and direction */
  sortBy?: string;
}

/** Paginated blog list response */
export interface BlogListResponse {
  /** Array of blog posts */
  posts: BlogPost[];
  /** Available categories for filtering */
  categories: BlogCategory[];
  /** Pagination metadata */
  meta: PaginationMeta;
}
