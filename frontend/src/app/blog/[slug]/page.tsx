/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Dynamic blog post detail page for Yakspirit Adventures.
 *              Server Component that statically generates popular blog posts,
 *              resolves post-specific SEO metadata, and renders the BlogDetail
 *              component with content loaded from the Laravel backend API.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { BlogDetail } from '@/components/features/blog/blog-detail';
import { BlogCard } from '@/components/features/blog/blog-card';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { placeholderImages } from '@/config/demo-images';
import { blogService } from '@/services/endpoints/blog';
import { demoBlogPosts } from '@/config/blog-demo-data';
import type { BlogPost } from '@/types/blog';

/** Force server-side rendering so each post is fetched from the backend. */
export const dynamic = 'force-dynamic';

/** Fallback title and description for missing posts. */
const BLOG_TITLE = 'Travel Blog Nepal | Yakspirit Adventures';
const BLOG_DESCRIPTION =
  'Discover Nepal travel guides, Trekking tips, destination insights, and stories from the Himalayas.';

/**
 * Generates SEO metadata for a specific blog post detail page.
 *
 * @param props - React props including the dynamic route params.
 * @returns Next.js Metadata object for the blog post route.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchPost(slug);

  const title = post?.seo.title ?? post?.title ?? BLOG_TITLE;
  const description = post?.seo.description ?? post?.excerpt ?? BLOG_DESCRIPTION;

  return {
    title,
    description,
    keywords: post?.seo.keywords ?? DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}${Routes.BLOG_DETAIL(slug)}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'article',
      images: [{ url: post?.featuredImage?.url ?? DEFAULT_SEO.ogImage ?? '' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [post?.featuredImage?.url ?? DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.BLOG_DETAIL(slug)}`,
    },
  };
}

/**
 * Fetches a single blog post by slug from the backend API.
 *
 * @param slug - The blog post URL slug.
 * @returns The resolved blog post or null.
 */
async function fetchPost(slug: string): Promise<BlogPost | null> {
  try {
    const response = await blogService.getPostBySlug(slug);
    if (response.success && response.data) {
      return response.data;
    }
  } catch {
    // Fall back to demo data when the API is unavailable.
  }

  return demoBlogPosts.find((p) => p.slug === slug) ?? null;
}

/**
 * Fetches a small set of related blog posts from the backend API.
 *
 * @param slug - The current post slug to exclude from results.
 * @returns Array of related posts.
 */
async function fetchRelatedPosts(slug: string): Promise<BlogPost[]> {
  try {
    const response = await blogService.getPosts({ limit: 4 });
    if (response.success && response.data?.posts?.length > 0) {
      return response.data.posts.filter((post) => post.slug !== slug).slice(0, 3);
    }
  } catch {
    // Fall back to demo data when the API is unavailable.
  }

  return demoBlogPosts.filter((p) => p.slug !== slug).slice(0, 3);
}

/**
 * Individual blog post detail page.
 *
 * @param props - React props including the dynamic route params.
 * @returns The rendered blog post page.
 */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<JSX.Element> {
  const { slug } = await params;
  const post = await fetchPost(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await fetchRelatedPosts(slug);

  return (
    <main className="min-h-screen bg-white">
      <TrekkingStyleHero
        title={post.title}
        backgroundImage={post.featuredImage?.url ?? placeholderImages.blog}
        compact
        short
      />

      <section className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            <BlogDetail post={post} />
          </div>
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:p-10">
              <h2 className="mb-4 sm:mb-6 text-xl font-bold text-navy sm:text-2xl">Related Articles</h2>
              <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((related) => (
                  <BlogCard key={related.id} post={related} />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
