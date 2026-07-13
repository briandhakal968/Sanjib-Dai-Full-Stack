/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Seat sharing flights listing page for Yakspirit Adventures.
 *              Server Component that renders a hero banner, the SeatSearch form,
 *              and SeatResults with available group departures. Falls back to
 *              mock data when the API is unavailable.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

import type { JSX } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { tourImages } from '@/config/demo-images';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { SeatSearch, type SeatSearchProps } from '@/components/features/seat-sharing/seat-search/seat-search';
import { SeatResults } from '@/components/features/seat-sharing/seat-results/seat-results';
import { trekService } from '@/services/endpoints/trekking';
import type { GroupDeparture } from '@/components/features/seat-sharing/seat-results/seat-results';
import type { SeatSearchParams } from '@/services/endpoints/trekking';

/**
 * Generates SEO metadata for the seat sharing page.
 *
 * @returns Next.js Metadata object for the /seat-sharing route.
 */
export async function generateMetadata(): Promise<Metadata> {
  const seo = pageConfigs.seatSharing.seo;

  return {
    title: seo.title ?? DEFAULT_SEO.title,
    description: seo.description ?? DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: seo.title ?? DEFAULT_SEO.title,
      description: seo.description ?? DEFAULT_SEO.description,
      url: `${siteConfig.url}${Routes.SEAT_SHARING}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: pageConfigs.seatSharing.hero.backgroundImage ?? DEFAULT_SEO.ogImage ?? '' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title ?? DEFAULT_SEO.title,
      description: seo.description ?? DEFAULT_SEO.description,
      images: [pageConfigs.seatSharing.hero.backgroundImage ?? DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.SEAT_SHARING}`,
    },
  };
}

/** Mock group departures used when the API is unreachable. */
const MOCK_DEPARTURES: GroupDeparture[] = [
  {
    id: 'seat-ebc-001',
    destination: 'Everest Base Camp',
    destinationImage: tourImages.everestBaseCamp,
    date: '2026-06-20',
    departureTime: '06:30',
    totalSeats: 5,
    availableSeats: 2,
    pricePerSeat: { amount: 95000, currency: 'NPR' },
    totalPrice: { amount: 475000, currency: 'NPR' },
    operator: 'Yakspirit Adventures',
    duration: { value: 4, unit: 'hours' },
    status: 'limited',
  },
  {
    id: 'seat-abc-002',
    destination: 'Annapurna Base Camp',
    destinationImage: tourImages.annapurnaSanctuary,
    date: '2026-06-22',
    departureTime: '07:00',
    totalSeats: 5,
    availableSeats: 4,
    pricePerSeat: { amount: 42000, currency: 'NPR' },
    totalPrice: { amount: 210000, currency: 'NPR' },
    operator: 'Yakspirit Adventures',
    duration: { value: 3, unit: 'hours' },
    status: 'available',
  },
  {
    id: 'seat-ltg-003',
    destination: 'Langtang Valley',
    destinationImage: tourImages.langtangValley,
    date: '2026-06-25',
    departureTime: '07:30',
    totalSeats: 5,
    availableSeats: 5,
    pricePerSeat: { amount: 28000, currency: 'NPR' },
    totalPrice: { amount: 140000, currency: 'NPR' },
    operator: 'Yakspirit Adventures',
    duration: { value: 3, unit: 'hours' },
    status: 'available',
  },
  {
    id: 'seat-muk-004',
    destination: 'Muktinath Temple',
    destinationImage: tourImages.muktinathTemple,
    date: '2026-06-28',
    departureTime: '06:30',
    totalSeats: 5,
    availableSeats: 0,
    pricePerSeat: { amount: 55000, currency: 'NPR' },
    totalPrice: { amount: 275000, currency: 'NPR' },
    operator: 'Yakspirit Adventures',
    duration: { value: 5, unit: 'hours' },
    status: 'fully_booked',
  },
];

/**
 * Server action invoked by the SeatSearch client component.
 * Redirects back to the seat sharing page with search query parameters.
 *
 * @param data - Validated seat search input from the user.
 */
async function searchSeatsAction(
  data: Parameters<NonNullable<SeatSearchProps['onSubmit']>>[0],
) {
  'use server';

  const params = new URLSearchParams();
  params.set('destination', data.destination);
  params.set('departureDate', data.departureDate);
  params.set('passengers', String(data.passengers));

  redirect(`${Routes.SEAT_SHARING}?${params.toString()}`);
}

/**
 * Fetches available seat-sharing departures, falling back to mock data when the
 * API request fails.
 *
 * @returns Array of group departures to display.
 */
async function fetchDepartures(): Promise<GroupDeparture[]> {
  try {
    const response = await trekService.searchSeats({});
    if (response.success && response.data?.seats && response.data.seats.length > 0) {
      return response.data.seats.map((seat) => ({
        id: seat.id,
        destination: seat.tourName,
        date: seat.date,
        departureTime: seat.departureTime,
        totalSeats: seat.availableSeats + 1,
        availableSeats: seat.availableSeats,
        pricePerSeat: seat.pricePerSeat,
        totalPrice: {
          amount: seat.pricePerSeat.amount * seat.availableSeats,
          currency: seat.pricePerSeat.currency,
        },
        operator: 'Yakspirit Adventures',
        duration: { value: 3, unit: 'hours' },
        status: seat.availableSeats === 0 ? 'fully_booked' : seat.availableSeats <= 2 ? 'limited' : 'available',
      }));
    }
    return MOCK_DEPARTURES;
  } catch {
    return MOCK_DEPARTURES;
  }
}

/**
 * Search parameters expected by the seat sharing listing page.
 */
type SeatSharingSearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Seat sharing flights listing page.
 *
 * @param props - React props including URL search params.
 * @returns The rendered seat sharing page.
 */
export default async function SeatSharingPage({
  searchParams,
}: {
  searchParams: SeatSharingSearchParams;
}): Promise<JSX.Element> {
  const params = await searchParams;
  const destinationParam = typeof params.destination === 'string' ? params.destination.toLowerCase() : '';
  const dateParam = typeof params.departureDate === 'string' ? params.departureDate : '';

  const allDepartures = await fetchDepartures();
  const filteredDepartures = allDepartures.filter((departure) => {
    const matchesDestination = destinationParam
      ? departure.destination.toLowerCase().includes(destinationParam)
      : true;
    const matchesDate = dateParam ? departure.date === dateParam : true;
    return matchesDestination && matchesDate;
  });

  return (
    <main className="min-h-screen">
      <TrekkingStyleHero
        title={pageConfigs.seatSharing.hero.title}
        backgroundImage={pageConfigs.seatSharing.hero.backgroundImage ?? placeholderImages.tour}
      />

      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-10">
          <div className="mx-auto max-w-4xl">
            <SeatSearch onSubmit={searchSeatsAction} />
          </div>

          <SeatResults departures={filteredDepartures} />
        </div>
      </section>
    </main>
  );
}
