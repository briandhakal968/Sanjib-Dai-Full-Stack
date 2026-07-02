import type { JSX } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { trekService } from '@/services/endpoints/trekking';
import { regionService } from '@/services/endpoints/region';
import type { Trek } from '@/types/trek';
import type { Region } from '@/types/region';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { TourCard } from '@/components/features/trekking/tour-card/tour-card';

export const revalidate = 60;

interface Props {
  params: Promise<{ region: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { region } = await params;
  try {
    const response = await regionService.getRegion(region);
    if (response.success && response.data) {
      const r = response.data;
      return {
        title: `${r.name} Trekking - ${siteConfig.name}`,
        description: r.shortDescription || r.description || `Explore trekking packages in the ${r.name} region of Nepal.`,
        openGraph: {
          title: `${r.name} Trekking - ${siteConfig.name}`,
          description: r.shortDescription || r.description || `Explore trekking packages in the ${r.name} region of Nepal.`,
          url: `${siteConfig.url}${Routes.TREKKING_REGION(region)}`,
          siteName: siteConfig.name,
          images: r.image ? [{ url: r.image }] : undefined,
        },
      };
    }
  } catch {
    // Fall through to default metadata.
  }
  const name = region.replace(/-/g, ' ');
  return {
    title: `${name} Trekking - ${siteConfig.name}`,
    description: `Explore trekking packages in the ${name} region of Nepal.`,
  };
}

async function fetchRegion(slug: string): Promise<Region | null> {
  try {
    const response = await regionService.getRegion(slug);
    if (response.success && response.data) {
      return response.data;
    }
    return null;
  } catch {
    return null;
  }
}

async function fetchToursByRegion(
  regionSlug: string,
  regionName: string,
): Promise<Trek[]> {
  try {
    // Fetch all active trekking tours once. The tour's `region` field is loosely
    // populated (e.g. "Everest Region", "Everest", "Langtang (Rasuwa)"), so we
    // need flexible client-side matching against the region slug/name.
    const response = await trekService.getAll({ category: 'trekking', limit: 50 });
    if (response.success && response.data?.tours) {
      const normalize = (s: string) =>
        s.toLowerCase().replace(/\s+/g, '-').replace(/[()]/g, '').trim();
      const slug = normalize(regionSlug);
      const name = normalize(regionName);
      return response.data.tours.filter((t) => {
        const tr = normalize(t.region ?? '');
        if (!tr) return false;
        return tr === slug || tr === name || tr.includes(slug) || slug.includes(tr) || tr.includes(name) || name.includes(tr);
      });
    }
    return [];
  } catch {
    return [];
  }
}

export default async function TrekkingRegionPage({ params }: Props): Promise<JSX.Element> {
  const { region } = await params;
  const regionData = await fetchRegion(region);
  const regionName = regionData?.name ?? region.replace(/-/g, ' ');
  // Run region fetch and tour list in parallel — both are independent.
  const [tours] = await Promise.all([
    fetchToursByRegion(region, regionName),
    Promise.resolve(regionData),
  ]);

  // Prefer the region image set in the admin panel; fall back to a tour's gallery
  // image, then to the generic placeholder.
  const heroImage =
    regionData?.image ?? regionData?.imageUrl ?? tours[0]?.gallery[0]?.url ?? placeholderImages.tour;

  const regionTitle = regionData?.name
    ? regionData.name
    : region.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Banner — uses the region image set in the admin panel */}
      <TrekkingStyleHero title={regionTitle} backgroundImage={heroImage} />

      {/* Region intro (shown only if a description is set) */}
      {regionData?.description && (
        <section className="px-4 py-12 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
              {regionData.description}
            </p>
          </div>
        </section>
      )}

      {/* Tour Cards */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-navy sm:text-4xl">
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
              <p className="font-medium mt-2 text-gray-500">
                No trekking packages available for this region yet.
              </p>
              <Link
                href={Routes.TREKKING}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#d9991a] px-6 py-3 font-bold text-[#031640] transition-colors hover:bg-[#b37a12]"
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
