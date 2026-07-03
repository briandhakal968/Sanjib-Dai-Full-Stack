import type { JSX } from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import { DynamicPageContent } from '@/components/pages/dynamic-page-content';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `Privacy Policy - ${siteConfig.name}`,
    description: `Read the privacy policy of ${siteConfig.name}. Learn how we collect, use, and protect your personal data.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Privacy Policy - ${siteConfig.name}`,
      description: `Read the privacy policy of ${siteConfig.name}.`,
      url: `${siteConfig.url}/privacy-policy`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: DEFAULT_SEO.ogImage ?? '' }],
    },
    alternates: {
      canonical: `${siteConfig.url}/privacy-policy`,
    },
  };
}

export default async function PrivacyPolicyPage(): Promise<JSX.Element> {
  const { banner } = await getPageBanner('privacy-policy');
  const heroImage = resolveBannerUrl(banner, placeholderImages.tour);
  return (
    <>
      <TrekkingStyleHero title="Privacy Policy" backgroundImage={heroImage} />
      <DynamicPageContent slug="privacy-policy" />
    </>
  );
}
