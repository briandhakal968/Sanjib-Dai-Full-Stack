/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Homepage for the Yakspirit Adventures Nepal travel platform.
 *              Server Component that renders all homepage sections,
 *              fetches featured tours from the Laravel backend, and
 *              injects Organization and WebSite structured data.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { SchemaMarkup } from '@/components/seo/schema-markup';
import {
  AnimatedMountainHero,
  AboutUsCallout,
  PopularTours,
  PeakClimbing,
  MountainBiking,
  CoreStrengths,
  Stats,
  Reviews,
  BlogPreview,
  SocialFeed,
  ActivityPath,
} from '@/components/features/home';
import type { Trek } from '@/types/trek';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'https://demo.dilscashmere.com';

/** Revalidate the homepage every 60 seconds for fast loads with fresh data. */
export const revalidate = 60;

/**
 * Generates SEO metadata for the homepage.
 *
 * @returns Next.js Metadata object for the home route
 */
export function generateMetadata(): Metadata {
  const pageSeo = pageConfigs.home.seo;

  return {
    title: pageSeo.title ?? DEFAULT_SEO.title,
    description: pageSeo.description ?? DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: pageSeo.title ?? DEFAULT_SEO.title,
      description: pageSeo.description ?? DEFAULT_SEO.description,
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: DEFAULT_SEO.ogImage ?? '',
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageSeo.title ?? DEFAULT_SEO.title,
      description: pageSeo.description ?? DEFAULT_SEO.description,
      images: [DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: siteConfig.url,
    },
  };
}

async function fetchPopularTours(): Promise<Trek[]> {
  try {
    const res = await fetch(`${API_BASE}/api/tours?limit=9`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    if (data.success && data.data?.tours) {
      return data.data.tours.slice(0, 9);
    }
  } catch {
    // Fall through.
  }

  try {
    const res = await fetch(`${API_BASE}/api/tours?limit=9&isPopular=1`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    if (data.success && data.data?.tours) {
      return data.data.tours.slice(0, 9);
    }
  } catch {
    // Return empty when both endpoints fail.
  }

  return [];
}

async function fetchToursByCategory(
  category: string,
  limit: number
): Promise<Trek[]> {
  try {
    const res = await fetch(
      `${API_BASE}/api/tours?category=${category}&limit=${limit}`,
      { next: { revalidate: 60 } }
    );
    const data = await res.json();
    if (data.success && data.data?.tours) {
      return data.data.tours.slice(0, limit);
    }
  } catch {
    // Return empty on failure.
  }
  return [];
}

/**
 * Homepage server component for Yakspirit Adventures.
 *
 * Renders the complete marketing homepage including hero, search, featured
 *              tours, destinations, reviews, fleet, FAQ, and blog preview sections.
 * Also injects Organization and WebSite JSON-LD structured data.
 *
 * @returns The homepage element
 */
export default async function Home() {
  const [popularTours, peakClimbingTours, mountainBikingTours] = await Promise.all([
    fetchPopularTours(),
    fetchToursByCategory('peak-climbing', 3),
    fetchToursByCategory('mountain-biking', 3),
  ]);

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    description: siteConfig.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      addressCountry: siteConfig.address.country,
      postalCode: siteConfig.address.zipCode,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.contactInfo.phone,
      email: siteConfig.contactInfo.email,
      contactType: 'customer service',
      availableLanguage: siteConfig.languages,
    },
    sameAs: Object.values(siteConfig.socialLinks).filter(Boolean),
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/search?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <SchemaMarkup schema={[organizationSchema, websiteSchema]} />

      <AnimatedMountainHero />

      <ActivityPath />

      <AboutUsCallout />

      <PeakClimbing tours={peakClimbingTours} />
      <PopularTours tours={popularTours} />
      <MountainBiking tours={mountainBikingTours} />
      <CoreStrengths />
      <Reviews />
      <SocialFeed />
      <BlogPreview />
    </>
  );
}
