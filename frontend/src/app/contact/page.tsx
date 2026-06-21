/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Contact page for Yakspirit Adventures.
 *              Server Component that displays contact information and a
 *              contact form with a modern two-column layout.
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
import { ContactForm } from './contact-form';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

export function generateMetadata(): Metadata {
  const pageSeo = pageConfigs.contact.seo;

  return {
    title: pageSeo.title ?? DEFAULT_SEO.title,
    description: pageSeo.description ?? DEFAULT_SEO.description,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: pageSeo.title ?? DEFAULT_SEO.title,
      description: pageSeo.description ?? DEFAULT_SEO.description,
      url: `${siteConfig.url}${Routes.CONTACT}`,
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
      canonical: `${siteConfig.url}${Routes.CONTACT}`,
    },
  };
}

const contactCards = [
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Thamel, Kathmandu, Nepal',
    href: '#map',
  },
  {
    icon: Mail,
    label: 'Email Us',
    value: 'info@yakspiritadventures.com',
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '01 4567890',
    subValue: '9801234567',
    href: `tel:${siteConfig.phone}`,
    hrefSecondary: `tel:${siteConfig.mobile ?? ''}`,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+977 9851234567',
    href: `https://wa.me/${(siteConfig.whatsapp ?? '').replace(/[^\d]/g, '')}`,
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Sun - Fri: 9:00 AM - 6:00 PM',
    href: null,
  },
];

export default async function ContactPage() {
  const { banner } = await getPageBanner('contact');
  const heroImage = resolveBannerUrl(banner, pageConfigs.contact.hero.backgroundImage ?? placeholderImages.tour);

  return (
    <>
      <TrekkingStyleHero
        title={pageConfigs.contact.hero.title}
        backgroundImage={heroImage}
      />

      {/* Contact section */}
      <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 space-y-8">
                <div>
                  <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
                    Contact Us
                  </span>
                  <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                    Let&apos;s plan your next adventure
                  </h2>
                  <p className="mt-4 text-gray-600">
                    Have a question or ready to book? Reach out and our team will respond promptly.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactCards.map((card) => {
                    const Icon = card.icon;
                    const content = (
                      <div className="flex items-start gap-4 transition-colors hover:text-gold-500">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-600">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                            {card.label}
                          </p>
                          <p className="mt-1.5 text-base font-semibold text-navy-900">
                            {card.value}
                          </p>
                          {'subValue' in card && card.subValue && (
                            <p className="mt-0.5 text-base font-semibold text-navy-900">
                              {card.subValue}
                            </p>
                          )}
                        </div>
                      </div>
                    );

                    if (card.href && 'hrefSecondary' in card && card.hrefSecondary) {
                      return (
                        <div key={card.label} className="space-y-1">
                          <a href={card.href} className="block">
                            {content}
                          </a>
                          <a
                            href={card.hrefSecondary}
                            className="ml-[60px] block text-xs text-gray-500 hover:text-navy-700"
                          >
                            {card.subValue}
                          </a>
                        </div>
                      );
                    }

                    return card.href ? (
                      <a key={card.label} href={card.href} className="block">
                        {content}
                      </a>
                    ) : (
                      <div key={card.label}>{content}</div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section id="map" className="bg-white px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
              Find Us on the Map
            </h2>
            <p className="mt-2 text-gray-600">
              Visit our office in Thamel, Kathmandu to start planning your Himalayan journey.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md">
            <iframe
              title="Yakspirit Adventures Office Location - Thamel, Kathmandu"
              src="https://www.google.com/maps?q=Thamel,+Kathmandu,+Nepal&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[21/9] w-full"
            />
          </div>
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-600">
            <MapPin className="h-4 w-4 text-gold-500" aria-hidden="true" />
            <span>Thamel, Kathmandu, Nepal</span>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Thamel%2C+Kathmandu%2C+Nepal"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 font-semibold text-navy-700 underline-offset-2 hover:underline"
            >
              Get directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
