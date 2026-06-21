/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Travel blog listing page for Yakspirit Adventures.
 *              Server Component that renders a hero banner and the BlogList
 *              component with posts, categories, and pagination metadata.
 *              Loads content from the Laravel backend API.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { BlogList } from '@/components/features/blog/blog-list';
import { blogService } from '@/services/endpoints/blog';
import { demoBlogPosts } from '@/config/blog-demo-data';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import type { BlogPost, BlogCategory } from '@/types/blog';
import type { PaginationMeta } from '@/types/common';

/** Force server-side rendering so the listing always reflects the latest posts. */
export const dynamic = 'force-dynamic';

/** Default blog metadata title and description. */
const BLOG_TITLE = 'Travel Blog Nepal | Yakspirit Adventures';
const BLOG_DESCRIPTION =
  'Discover Nepal travel guides, Trekking tips, destination insights, and stories from the Himalayas.';

/**
 * Generates SEO metadata for the travel blog listing page.
 *
 * @returns Next.js Metadata object for the /blog route.
 */
export async function generateMetadata(): Promise<Metadata> {
  const { banner } = await getPageBanner('blog');
  const heroImage = resolveBannerUrl(banner, pageConfigs.blog.hero.backgroundImage ?? DEFAULT_SEO.ogImage ?? '');

  return {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      url: `${siteConfig.url}${Routes.BLOG}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: heroImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      images: [heroImage],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.BLOG}`,
    },
  };
}

/** Default empty pagination metadata. */
const DEFAULT_PAGINATION: PaginationMeta = {
  page: 1,
  limit: 12,
  total: 0,
  totalPages: 0,
};

/**
 * Fetches blog posts and categories from the backend API.
 *
 * @returns Blog list data including posts, categories, and pagination metadata.
 */
async function fetchBlogData(): Promise<{
  posts: BlogPost[];
  categories: BlogCategory[];
  pagination: PaginationMeta;
}> {
  try {
    const response = await blogService.getPosts({ limit: 12 });
    if (response.success && response.data?.posts?.length > 0) {
      return {
        posts: response.data.posts,
        categories: response.data.categories,
        pagination: response.data.meta ?? DEFAULT_PAGINATION,
      };
    }
  } catch {
    // Fall back to demo data when the API is unavailable.
  }

  // Extract unique categories from demo posts
  const categoryMap = new Map<string, BlogCategory>();
  for (const post of demoBlogPosts) {
    if (!categoryMap.has(post.category.id)) {
      categoryMap.set(post.category.id, post.category);
    }
  }

  return {
    posts: demoBlogPosts,
    categories: Array.from(categoryMap.values()),
    pagination: {
      page: 1,
      limit: 12,
      total: demoBlogPosts.length,
      totalPages: 1,
    },
  };
}

/**
 * Travel blog listing page.
 *
 * @returns The rendered blog listing page.
 */
export default async function BlogPage(): Promise<JSX.Element> {
  const { posts, categories, pagination } = await fetchBlogData();
  const { banner } = await getPageBanner('blog');
  const heroImage = resolveBannerUrl(banner, pageConfigs.blog.hero.backgroundImage ?? placeholderImages.tour);

  return (
    <main className="min-h-screen">
      <TrekkingStyleHero
        title={pageConfigs.blog.hero.title}
        backgroundImage={heroImage}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <BlogList posts={posts} categories={categories} pagination={pagination} />
        </div>
      </section>
    </main>
  );
}
