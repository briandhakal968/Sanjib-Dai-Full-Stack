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

      {/* Information / Notice section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-amber-100 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Important Information
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">
              Add a Helicopter Experience to Your Nepal Trip
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-5 lg:items-start">
            <div className="space-y-5 text-base leading-relaxed text-gray-700 lg:col-span-3">
              <p>
                Add an unforgettable helicopter experience to your Nepal adventure! Whether
                you&apos;re trekking to Everest Base Camp, climbing a peak, or exploring the
                Himalayas, we can customize your itinerary with a scenic helicopter ride
                before, during, or after your trip.
              </p>
              <p>
                Skip the long return trek from Everest Base Camp by taking a helicopter from
                near the base camp or along the trail back to Lukla, saving valuable time
                while enjoying spectacular aerial views of the Himalayas. You can also choose
                a helicopter flight to Lukla at the start of your trek or climb, avoiding
                airport delays and beginning your adventure in comfort.
              </p>
              <p>
                Contact us to customize your selected Nepal trip with a helicopter ride and
                create a truly unforgettable Himalayan experience.
              </p>
            </div>

            <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm lg:col-span-2">
              <h3 className="text-lg font-bold text-navy">Why add a Heli Experience?</h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  Helicopter return from Everest Base Camp, skipping days of trekking
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  Helicopter flight to Lukla, avoiding flight delays at the start of your trek
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  Spectacular aerial views of the Himalayas on every helicopter ride
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  Heli rides tailored to fit any existing trek, climb, or tour itinerary
                </li>
              </ul>

              <Button asChild variant="default" size="lg" className="mt-6 w-full bg-amber-600 text-white hover:bg-amber-700">
                <Link href={Routes.CONTACT}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Customize Your Heli Experience
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </aside>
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
