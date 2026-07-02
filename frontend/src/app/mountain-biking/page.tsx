import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';
import { trekService } from '@/services/endpoints/trekking';
import { categoryPageSettingService } from '@/services/endpoints/category-page-setting';
import type { Trek } from '@/types/trek';

/** Revalidate every 60s so tour lists pick up backend updates. */
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Mountain Biking - ${siteConfig.name}`,
    description: `Explore mountain biking adventures in Nepal with ${siteConfig.name}.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Mountain Biking - ${siteConfig.name}`,
      description: `Explore mountain biking adventures in Nepal with ${siteConfig.name}.`,
      url: `${siteConfig.url}${Routes.MOUNTAIN_BIKING}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.destination }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Mountain Biking - ${siteConfig.name}`,
      description: `Explore mountain biking adventures in Nepal with ${siteConfig.name}.`,
      images: [placeholderImages.destination],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.MOUNTAIN_BIKING}`,
    },
  };
}

async function fetchMountainBikingTours(): Promise<Trek[]> {
  try {
    const response = await trekService.getAll({ category: 'mountain-biking', limit: 50 });
    if (response.success && response.data?.tours) {
      return response.data.tours;
    }
  } catch {
    // Fall through to empty.
  }
  return [];
}

async function fetchCategoryBanner(): Promise<string | null> {
  try {
    const response = await categoryPageSettingService.getSettings();
    if (response.success && response.data) {
      const row = response.data.find((s) => s.category === 'mountain-biking');
      return row?.bannerImage ?? null;
    }
  } catch {
    // ignore
  }
  return null;
}

export default async function MountainBikingPage(): Promise<JSX.Element> {
  const [tours, categoryBanner] = await Promise.all([fetchMountainBikingTours(), fetchCategoryBanner()]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner — admin-controlled via the mountain-biking admin page */}
      <TrekkingStyleHero
        title="Mountain Biking"
        backgroundImage={categoryBanner ?? placeholderImages.destination}
      />

      {/* Mountain Biking Packages */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy sm:text-4xl">
            Mountain Biking Packages
          </h2>
          {tours.length === 0 ? (
            <p className="text-center text-sm font-medium text-gray-600">
              No mountain biking packages available yet. Please check back soon.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  detailHref={Routes.MOUNTAIN_BIKING_DETAIL(tour.slug)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
