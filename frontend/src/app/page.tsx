/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Homepage for the Yakspirit Adventures Nepal travel platform.
 *              Lightweight server component: sends the hero + SEO markup
 *              immediately, then the below-the-fold sections (which are
 *              client components) take over and fetch their own data
 *              after hydration. No server-side data fetching = no waiting.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { SchemaMarkup } from '@/components/seo/schema-markup';
import { AnimatedMountainHero } from '@/components/features/home/animated-mountain-hero/animated-mountain-hero';
import { ActivityPath } from '@/components/features/home/activity-path/activity-path';
import { AboutUsCallout } from '@/components/features/home/about-us-callout/about-us-callout';
import { PeakClimbing } from '@/components/features/home/peak-climbing/peak-climbing';
import { PopularTours } from '@/components/features/home/popular-tours/popular-tours';
import { MountainBiking } from '@/components/features/home/mountain-biking/mountain-biking';
import { CoreStrengths } from '@/components/features/home/why-choose-us/core-strengths';
import { Reviews } from '@/components/features/home/reviews/reviews';
import { SocialFeed } from '@/components/features/home/social-feed/social-feed';
import { BlogPreview } from '@/components/features/home/blog-preview/blog-preview';

/** Revalidate the homepage every 60 seconds. */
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

export default function Home() {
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

      {/* Hero — server-rendered, no data needed, appears immediately */}
      <AnimatedMountainHero />

      {/* Below-the-fold sections — these are client components that
          fetch their own data after hydration. The server doesn't
          wait for any of them, so the initial HTML response is
          fast and the page becomes interactive immediately. */}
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
