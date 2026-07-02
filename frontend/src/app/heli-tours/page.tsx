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

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Heli Tours - ${siteConfig.name}`,
    description: `Explore heli tours in Nepal with ${siteConfig.name}.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Heli Tours - ${siteConfig.name}`,
      description: `Explore heli tours in Nepal with ${siteConfig.name}.`,
      url: `${siteConfig.url}${Routes.HELI_TOURS}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.destination }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Heli Tours - ${siteConfig.name}`,
      description: `Explore heli tours in Nepal with ${siteConfig.name}.`,
      images: [placeholderImages.destination],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.HELI_TOURS}`,
    },
  };
}

async function fetchHeliToursTours(): Promise<Trek[]> {
  try {
    const response = await trekService.getAll({ category: 'heli-tours', limit: 50 });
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
      const row = response.data.find((s) => s.category === 'heli-tours');
      return row?.bannerImage ?? null;
    }
  } catch {
    // ignore
  }
  return null;
}

export default async function HeliToursPage(): Promise<JSX.Element> {
  const [tours, categoryBanner] = await Promise.all([fetchHeliToursTours(), fetchCategoryBanner()]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <TrekkingStyleHero
        title="Heli Tours"
        backgroundImage={categoryBanner ?? placeholderImages.destination}
      />

      {/* Heli Tours Packages */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy sm:text-4xl">
            Heli Tours Packages
          </h2>
          {tours.length === 0 ? (
            <p className="text-center text-sm font-medium text-gray-600">
              No heli tour packages available yet. Please check back soon.
            </p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  detailHref={Routes.HELI_TOURS_DETAIL(tour.slug)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
