/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: FAQ page for Yakspirit Adventures.
 *              Server Component that displays frequently asked questions
 *              from the CMS with a static fallback and FAQ schema JSON-LD.
 * Author: AI Generated
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import { FAQAccordion } from './faq-accordion';

/**
 * Generates SEO metadata for the FAQ page.
 *
 * @returns Next.js Metadata object for the FAQ route
 */
export function generateMetadata(): Metadata {
  const pageSeo = pageConfigs.faq.seo;

  return {
    title: pageSeo.title ?? DEFAULT_SEO.title,
    description: pageSeo.description ?? DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: pageSeo.title ?? DEFAULT_SEO.title,
      description: pageSeo.description ?? DEFAULT_SEO.description,
      url: `${siteConfig.url}${Routes.FAQ}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: DEFAULT_SEO.ogImage ?? '' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageSeo.title ?? DEFAULT_SEO.title,
      description: pageSeo.description ?? DEFAULT_SEO.description,
      images: [DEFAULT_SEO.ogImage ?? ''],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.FAQ}`,
    },
  };
}

/**
 * FAQ page server component.
 *
 * Renders a hero banner and a client-side FAQ accordion that loads CMS data
 * with a static fallback. Injects FAQPage JSON-LD structured data.
 *
 * @returns The FAQ page element
 */
export default async function FAQPage() {
  const { banner } = await getPageBanner('faq');
  const heroImage = resolveBannerUrl(banner, pageConfigs.faq.hero.backgroundImage ?? placeholderImages.tour);

  return (
    <>
      <TrekkingStyleHero
        title={pageConfigs.faq.hero.title}
        backgroundImage={heroImage}
      />

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-gray-600">
              Find answers to common questions about our Trekkings,
              booking process, and travel in Nepal.
            </p>
          </div>

          <FAQAccordion />
        </div>
      </section>
    </>
  );
}
