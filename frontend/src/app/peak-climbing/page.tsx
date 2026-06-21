import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';
import { peakClimbingPackages, peakClimbingToTrek, getPeakClimbingPackage, type PeakClimbingPackage } from '@/data/peak-climbing-data';

export { peakClimbingPackages, peakClimbingToTrek, getPeakClimbingPackage, type PeakClimbingPackage } from '@/data/peak-climbing-data';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Peak Climbing - ${siteConfig.name}`,
    description: `Explore peak climbing expeditions in Nepal with ${siteConfig.name}.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Peak Climbing - ${siteConfig.name}`,
      description: `Explore peak climbing expeditions in Nepal with ${siteConfig.name}.`,
      url: `${siteConfig.url}${Routes.PEAK_CLIMBING}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.destination }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Peak Climbing - ${siteConfig.name}`,
      description: `Explore peak climbing expeditions in Nepal with ${siteConfig.name}.`,
      images: [placeholderImages.destination],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.PEAK_CLIMBING}`,
    },
  };
}

export default function PeakClimbingPage(): JSX.Element {
  const treks = peakClimbingPackages.map(peakClimbingToTrek);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <TrekkingStyleHero
        title="Peak Climbing"
        backgroundImage={placeholderImages.destination}
      />

      {/* Peak Climbing Packages */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Peak Climbing Packages
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {treks.map((trek) => (
              <TourCard
                key={trek.id}
                tour={trek}
                detailHref={Routes.PEAK_CLIMBING_DETAIL(trek.slug)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

