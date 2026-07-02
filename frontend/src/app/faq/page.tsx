import type { Metadata } from 'next';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import { faqService } from '@/services/endpoints/faq';
import { FAQAccordion } from './faq-accordion';
import type { FAQ } from '@/types/faq';

export const revalidate = 3600;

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

async function fetchFAQs(): Promise<FAQ[]> {
  try {
    const response = await faqService.getFAQs();
    if (response.data?.faqs?.length > 0) {
      return response.data.faqs
        .filter((f: FAQ) => f.isActive)
        .sort((a: FAQ, b: FAQ) => a.order - b.order);
    }
  } catch {
    // Fall through to empty.
  }
  return [];
}

export default async function FAQPage() {
  const [{ banner }, faqs] = await Promise.all([
    getPageBanner('faq'),
    fetchFAQs(),
  ]);
  const heroImage = resolveBannerUrl(banner, pageConfigs.faq.hero.backgroundImage ?? placeholderImages.tour);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-amber-50/30 to-white">
      <TrekkingStyleHero
        title={pageConfigs.faq.hero.title}
        backgroundImage={heroImage}
      />

      <section className="relative overflow-hidden px-4 py-12 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 -z-0" aria-hidden="true">
          <div className="absolute -left-12 top-10 h-40 w-40 rounded-full bg-gradient-to-br from-amber-200/40 to-rose-200/40 blur-3xl" />
          <div className="absolute -right-12 top-32 h-48 w-48 rounded-full bg-gradient-to-br from-sky-200/40 to-emerald-200/40 blur-3xl" />
          <div className="absolute left-1/3 top-64 h-32 w-32 rounded-full bg-gradient-to-br from-violet-200/30 to-pink-200/30 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="mb-6 sm:mb-10 text-center text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <FAQAccordion initialFAQs={faqs} />
        </div>
      </section>
    </main>
  );
}
