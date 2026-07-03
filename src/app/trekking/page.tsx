import type { JSX } from 'react';
import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { trekService } from '@/services/endpoints/trekking';
import { categoryPageSettingService } from '@/services/endpoints/category-page-setting';
import type { Trek } from '@/types/trek';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';

/** Revalidate every 60 seconds for fast loads with fresh tours. */
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const seo = pageConfigs.heliTours.seo;

  return {
    title: seo.title ?? DEFAULT_SEO.title,
    description: seo.description ?? DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: seo.title ?? DEFAULT_SEO.title,
      description: seo.description ?? DEFAULT_SEO.description,
      url: `${siteConfig.url}${Routes.TREKKING}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: pageConfigs.heliTours.hero.backgroundImage ?? DEFAULT_SEO.ogImage ?? '' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title ?? DEFAULT_SEO.title,
      description: seo.description ?? DEFAULT_SEO.description,
      images: [pageConfigs.heliTours.hero.backgroundImage ?? DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.TREKKING}`,
    },
  };
}

async function fetchTours(): Promise<Trek[]> {
  try {
    const response = await trekService.getAll({ category: 'trekking', limit: 100 });
    if (response.success && response.data?.tours) {
      return response.data.tours;
    }
    return [];
  } catch {
    return [];
  }
}

async function fetchCategoryBanner(): Promise<string | null> {
  try {
    const response = await categoryPageSettingService.getSettings();
    if (response.success && response.data) {
      const row = response.data.find((s) => s.category === 'trekking');
      return row?.bannerImage ?? null;
    }
  } catch {
    // ignore
  }
  return null;
}

export default async function TrekkingPage(): Promise<JSX.Element> {
  const [allTours, categoryBanner] = await Promise.all([
    fetchTours(),
    fetchCategoryBanner(),
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner — admin-controlled via the trekking admin page */}
      <TrekkingStyleHero
        title="Trekking"
        backgroundImage={categoryBanner ?? pageConfigs.heliTours.hero.backgroundImage ?? placeholderImages.tour}
      />

      {/* All Trekking Tour Packages */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-extrabold text-navy sm:text-4xl">
              All Trekking Packages
            </h2>
            <p className="font-medium mt-2 text-sm text-gray-600 sm:text-base">
              {allTours.length} {allTours.length === 1 ? 'package' : 'packages'} available
            </p>
          </div>
          {allTours.length === 0 ? (
            <p className="text-center text-sm font-medium text-gray-600">
              No trekking packages available yet. Please check back soon.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {allTours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  detailHref={Routes.TREKKING_DETAIL(tour.slug)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
