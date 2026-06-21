import type { JSX } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { trekService } from '@/services/endpoints/trekking';
import type { Trek } from '@/types/trek';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ region: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  const name = region.replace(/-/g, ' ');
  return {
    title: `${name} Trekking - ${siteConfig.name}`,
    description: `Explore trekking packages in the ${name} region of Nepal.`,
  };
}

async function fetchToursByRegion(regionSlug: string): Promise<Trek[]> {
  try {
    const response = await trekService.getAll({ limit: 100 });
    const tours = (response.data as unknown) as Trek[];
    if (response.success && Array.isArray(tours)) {
      return tours.filter((t) => {
        const r = (t.region ?? 'other').toLowerCase().replace(/\s+/g, '-');
        return r === regionSlug;
      });
    }
    return [];
  } catch {
    return [];
  }
}

export default async function TrekkingRegionPage({ params }: Props): Promise<JSX.Element> {
  const { region } = await params;
  const tours = await fetchToursByRegion(region);
  const regionName = region.replace(/-/g, ' ');
  const regionTitle = regionName.charAt(0).toUpperCase() + regionName.slice(1);
  const totalPackages = tours.length;
  const heroImage = tours[0]?.gallery[0]?.url ?? placeholderImages.tour;

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner */}
      <TrekkingStyleHero
        title={regionTitle}
        backgroundImage={heroImage}
      />

      {/* Tour Cards */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy-900 sm:text-4xl">
            {regionTitle} Trekking Packages
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          {tours.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <h3 className="text-xl font-bold text-gray-900">No packages found</h3>
              <p className="mt-2 text-gray-500">
                No trekking packages available for this region yet.
              </p>
              <Link
                href={Routes.TREKKING}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#FD4620] px-6 py-3 font-bold text-[#031640] transition-colors hover:bg-[#ca3719]"
              >
                View All Regions
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
