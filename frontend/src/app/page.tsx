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
  ActivityCards,
  AboutUsCallout,
  PopularTours,
  PeakClimbing,
  MountainBiking,
  WhyChooseUs,
  Reviews,
  BlogPreview,
} from '@/components/features/home';
import { trekService } from '@/services/endpoints/trekking';
import type { Trek } from '@/types/trek';

/** Render the homepage dynamically so featured tours always come from the API. */
export const dynamic = 'force-dynamic';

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

/**
 * Fetches up to 9 treks from the backend API for the popular section.
 * Falls back to popular treks if the full list endpoint fails.
 *
 * @returns Array of Trek objects, limited to 9.
 */
async function fetchPopularTours(): Promise<Trek[]> {
  try {
    const response = await trekService.getAll({ limit: 9 });
    const tours = (response.data as unknown) as Trek[];
    if (response.success && Array.isArray(tours) && tours.length > 0) {
      return tours.slice(0, 9);
    }
  } catch {
    // Fall through to the popular endpoint.
  }

  try {
    const response = await trekService.getPopular();
    if (response.success && Array.isArray(response.data)) {
      return (response.data as Trek[]).slice(0, 9);
    }
  } catch {
    // Return empty when both endpoints fail.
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
  const popularTours = await fetchPopularTours();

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

      <ActivityCards />

      <AboutUsCallout />

      <PopularTours tours={popularTours} />
      <WhyChooseUs />
      <PeakClimbing limit={3} />
      <MountainBiking limit={3} />
      <Reviews />
      <BlogPreview />
    </>
  );
}
