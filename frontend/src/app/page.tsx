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

/** Revalidate the homepage every 60 seconds for fast loads with fresh data. */
export const revalidate = 60;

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

export default async function Home() {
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

      <PeakClimbing />
      <PopularTours />
      <MountainBiking />
      <CoreStrengths />
      <Reviews />
      <SocialFeed />
      <BlogPreview />
    </>
  );
}
