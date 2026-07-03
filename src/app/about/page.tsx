import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { AboutContent } from '@/components/features/about/about-content';
import { tourImages } from '@/config/demo-images';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';


export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const pageSeo = pageConfigs.about.seo;

  return {
    title: pageSeo.title ?? DEFAULT_SEO.title,
    description: pageSeo.description ?? DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: pageSeo.title ?? DEFAULT_SEO.title,
      description: pageSeo.description ?? DEFAULT_SEO.description,
      url: `${siteConfig.url}${Routes.ABOUT}`,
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
      canonical: `${siteConfig.url}${Routes.ABOUT}`,
    },
  };
}

export default async function AboutPage() {
  const { banner } = await getPageBanner('about');
  const heroImage = resolveBannerUrl(banner, pageConfigs.about.hero.backgroundImage ?? tourImages.everestBaseCamp);

  return (
    <>
      <TrekkingStyleHero
        title="About Us"
        backgroundImage={heroImage}
      />
      <AboutContent heroImage={heroImage} tourImages={tourImages} />
    </>
  );
}
