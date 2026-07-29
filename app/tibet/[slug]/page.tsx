import type { JSX } from 'react';
import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { TourDetail } from '@/components/features/trekking/tour-detail/tour-detail';
import type { Trek } from '@/types/trek';
import { serverApiGet } from '@/lib/utils';

/** Cache the page server-side for 1h; CMS updates trigger instant revalidation. */
export const revalidate = 3600;

const fetchTour = cache(async (slug: string): Promise<Trek | null> => {
  const json = await serverApiGet<{ success: boolean; data?: Trek }>(
    `/api/tours/${slug}`,
    3600,
    ['tours', `tour:${slug}`],
  );
  if (json?.success && json.data) {
    // Only serve tours that belong to the Tibet category on this route.
    if (json.data.category !== 'tibet') {
      return null;
    }
    return json.data;
  }
  return null;
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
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
      url: `${siteConfig.url}${Routes.TIBET_DETAIL(slug)}`,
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
      canonical: `${siteConfig.url}${Routes.TIBET_DETAIL(slug)}`,
    },
  };
}

export default async function TibetDetailPage({ params }: { params: Promise<{ slug: string }> }): Promise<JSX.Element> {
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
