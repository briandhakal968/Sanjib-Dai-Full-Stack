import type { JSX } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';
import { Button } from '@/components/ui/button/button';
import { trekService } from '@/services/endpoints/trekking';
import { categoryPageSettingService } from '@/services/endpoints/category-page-setting';
import type { Trek } from '@/types/trek';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Heli Experience - ${siteConfig.name}`,
    description: `Add an unforgettable helicopter experience to your Nepal adventure. Customize your trek, climb, or Himalayan journey with a scenic helicopter ride.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Heli Experience - ${siteConfig.name}`,
      description: `Add an unforgettable helicopter experience to your Nepal adventure. Customize your trek, climb, or Himalayan journey with a scenic helicopter ride.`,
      url: `${siteConfig.url}${Routes.HELI_TOURS}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.destination }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Heli Experience - ${siteConfig.name}`,
      description: `Add an unforgettable helicopter experience to your Nepal adventure. Customize your trek, climb, or Himalayan journey with a scenic helicopter ride.`,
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
        title="Heli Experience"
        backgroundImage={categoryBanner ?? placeholderImages.tour}
      />

      {/* Heli Experience Introduction */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20 bg-gray-50">
        <div className="mx-auto max-w-4xl space-y-6 text-base leading-relaxed text-gray-700">
          <p>
            A helicopter flight in the Himalayas is more than just transportation—it&apos;s an
            unforgettable experience. As you soar above snow-capped peaks, glaciers, deep
            valleys, and remote mountain villages, you&apos;ll gain a completely different
            perspective of Nepal&apos;s breathtaking landscapes.
          </p>
          <p>
            Whether you&apos;re short on time, prefer to avoid long descents, or simply want to
            make your adventure even more memorable, a helicopter return is the perfect option.
          </p>

          <h3 className="!mt-10 text-2xl font-bold text-navy">Why Choose a Helicopter Return?</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              Save valuable time if you have a short holiday but still want to experience a Himalayan trek.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              Skip the long downhill walk after reaching your destination and avoid retracing the same trail.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              Enjoy spectacular aerial views of mountains, glaciers, rivers, and valleys that few people ever experience.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              Travel in comfort after days of trekking at high altitude.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              Create a once-in-a-lifetime memory that will stay with you forever.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              Available on many of our adventures — check individual packages for helicopter return options.
            </li>
          </ul>

          <div className="!mt-8">
            <Link href={Routes.CONTACT}>
              <Button variant="primary" className="inline-flex items-center gap-2 bg-yellow text-white hover:bg-yellow/90">
                Contact Us to Customize Your Helicopter Trip
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Heli Experience Packages */}
      {tours.length > 0 && (
        <section className="px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-10 text-center text-3xl font-extrabold text-navy sm:text-4xl">
              Heli Experience Packages
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {tours.map((tour) => (
                <TourCard
                  key={tour.id}
                  tour={tour}
                  detailHref={Routes.HELI_TOURS_DETAIL(tour.slug)}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
