import type { JSX } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { trekService } from '@/services/endpoints/trekking';
import type { Trek } from '@/types/trek';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';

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

interface RegionGroup {
  name: string;
  slug: string;
  tours: Trek[];
  image: string;
}

async function fetchTours(): Promise<Trek[]> {
  try {
    const response = await trekService.getAll({ limit: 100 });
    const tours = (response.data as unknown) as Trek[];
    if (response.success && Array.isArray(tours)) {
      return tours;
    }
    return [];
  } catch {
    return [];
  }
}

function groupByRegion(tours: Trek[]): RegionGroup[] {
  const map = new Map<string, Trek[]>();
  for (const tour of tours) {
    const region = tour.region ?? 'Other';
    if (!map.has(region)) map.set(region, []);
    map.get(region)!.push(tour);
  }
  const groups: RegionGroup[] = [];
  for (const [name, regionTours] of map) {
    const slug = name.toLowerCase().replace(/\s+/g, '-');
    const image = regionTours[0]?.gallery[0]?.url ?? placeholderImages.tour;
    groups.push({ name, slug, tours: regionTours, image });
  }
  // Always include "Other" region
  if (!map.has('Other')) {
    groups.push({
      name: 'Other',
      slug: 'other',
      tours: [],
      image: placeholderImages.tour,
    });
  }
  const order = ['Everest', 'Annapurna', 'Langtang', 'Manaslu', 'Mustang', 'Kanchenjunga', 'Other'];
  groups.sort((a, b) => {
    const ia = order.indexOf(a.name);
    const ib = order.indexOf(b.name);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  return groups;
}

export default async function TrekkingPage(): Promise<JSX.Element> {
  const allTours = await fetchTours();
  const regions = groupByRegion(allTours);
  const totalPackages = allTours.length;

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <TrekkingStyleHero
        title="Trekking"
        backgroundImage={pageConfigs.heliTours.hero.backgroundImage ?? placeholderImages.tour}
      />

      {/* Trekking Regions */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Trekking Regions
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region) => (
              <Link
                key={region.name}
                href={Routes.TREKKING_REGION(region.slug)}
                className="group relative block overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3.5] overflow-hidden">
                  <Image
                    src={region.image}
                    alt={`${region.name} Region`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-xl font-extrabold text-white">{region.name} Region</h3>
                  <p className="mt-1 text-base font-bold text-white/80">
                    {region.tours.length} {region.tours.length === 1 ? 'Package' : 'Packages'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
