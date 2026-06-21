/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Dynamic Trekking detail page for Yakspirit Adventures.
 *              Server Component that resolves tour-specific SEO metadata
 *              and renders the TourDetail component with content loaded
 *              from the Laravel backend API.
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
import { TourDetail } from '@/components/features/trekking/tour-detail/tour-detail';
import { trekService } from '@/services/endpoints/trekking';
import type { Trek } from '@/types/trek';

/** Force server-side rendering on every request so backend data is always fresh. */
export const dynamic = 'force-dynamic';

/**
 * Generates SEO metadata for a specific Trekking detail page.
 *
 * @param props - React props including the dynamic route params.
 * @returns Next.js Metadata object for the tour detail route.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchTour(slug);

  const title = tour ? `${tour.title} | ${siteConfig.name}` : DEFAULT_SEO.title;
  const description = tour ? tour.overview : DEFAULT_SEO.description;

  return {
    title,
    description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title,
      description,
      url: `${siteConfig.url}${Routes.TREKKING_DETAIL(slug)}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'article',
      images: [{ url: tour?.gallery[0]?.url ?? DEFAULT_SEO.ogImage ?? '' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [tour?.gallery[0]?.url ?? DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.TREKKING_DETAIL(slug)}`,
    },
  };
}

/**
 * Fetches a single Trekking by slug from the backend API.
 *
 * @param slug - The tour URL slug.
 * @returns The resolved Trekking or null.
 */
async function fetchTour(slug: string): Promise<Trek | null> {
  try {
    const response = await trekService.getBySlug(slug);
    if (response.success && response.data) {
      return response.data;
    }
  } catch {
    // Return null when the API is unavailable.
  }

  return null;
}

/**
 * Individual Trekking detail page.
 *
 * @param props - React props including the dynamic route params.
 * @returns The rendered tour detail page.
 */
export default async function HeliTourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<JSX.Element> {
  const { slug } = await params;
  const tour = await fetchTour(slug);

  if (!tour) {
    notFound();
  }

  return (
    <main className="min-h-screen">
      <TourDetail tour={tour} />
    </main>
  );
}
