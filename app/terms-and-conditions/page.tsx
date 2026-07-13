import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import { DynamicPageContent } from '@/components/pages/dynamic-page-content';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Terms and Conditions - ${siteConfig.name}`,
    description: `Read the terms and conditions for using ${siteConfig.name} services. Read our policies on booking, cancellation, liability, and more.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Terms and Conditions - ${siteConfig.name}`,
      description: `Read the terms and conditions for using ${siteConfig.name} services.`,
      url: `${siteConfig.url}/terms-and-conditions`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: DEFAULT_SEO.ogImage ?? '' }],
    },
    alternates: {
      canonical: `${siteConfig.url}/terms-and-conditions`,
    },
  };
}

export default async function TermsAndConditionsPage(): Promise<JSX.Element> {
  const { banner } = await getPageBanner('terms-and-conditions');
  const heroImage = resolveBannerUrl(banner, placeholderImages.tour);
  return (
    <>
      <TrekkingStyleHero title="Terms and Conditions" backgroundImage={heroImage} />
      <DynamicPageContent slug="terms-and-conditions" />
    </>
  );
}
