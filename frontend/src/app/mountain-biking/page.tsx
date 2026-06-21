import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';
import { mountainBikingPackages, mountainBikingToTrek, getMountainBikingPackage, type MountainBikingPackage } from '@/data/mountain-biking-data';

export { mountainBikingPackages, mountainBikingToTrek, getMountainBikingPackage, type MountainBikingPackage } from '@/data/mountain-biking-data';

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

export default function MountainBikingPage(): JSX.Element {
  const treks = mountainBikingPackages.map(mountainBikingToTrek);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <TrekkingStyleHero
        title="Mountain Biking"
        backgroundImage={placeholderImages.destination}
      />

      {/* Mountain Biking Packages */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Mountain Biking Packages
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {treks.map((trek) => (
              <TourCard
                key={trek.id}
                tour={trek}
                detailHref={Routes.MOUNTAIN_BIKING_DETAIL(trek.slug)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
