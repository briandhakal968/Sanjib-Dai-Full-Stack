import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { PlanYourTripFormWrapper } from '@/components/features/plan-your-trip/plan-your-trip-form-wrapper';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Plan Your Trip - ${siteConfig.name}`,
    description: `Plan your custom adventure in Nepal with ${siteConfig.name}. Tell us your preferences and we will craft the perfect itinerary.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Plan Your Trip - ${siteConfig.name}`,
      description: `Plan your custom adventure in Nepal with ${siteConfig.name}.`,
      url: `${siteConfig.url}${Routes.PLAN_YOUR_TRIP}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.tour }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Plan Your Trip - ${siteConfig.name}`,
      description: `Plan your custom adventure in Nepal with ${siteConfig.name}.`,
      images: [placeholderImages.tour],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.PLAN_YOUR_TRIP}`,
    },
  };
}

export default function PlanYourTripPage(): JSX.Element {
  return (
    <main className="min-h-screen bg-white">
      <TrekkingStyleHero
        title="Plan Your Trip"
        backgroundImage={placeholderImages.tour}
      />

      {/* Form Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <PlanYourTripFormWrapper />
        </div>
      </section>
    </main>
  );
}
