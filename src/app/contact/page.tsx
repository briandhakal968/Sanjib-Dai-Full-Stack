import type { JSX } from 'react';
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
    href: 'mailto:info@yakspiritadventures.com',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+977 9851074267',
    href: 'tel:+9779851074267',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: '+977 9851074267',
    href: 'https://wa.me/9779851074267',
  },
  {
    icon: Clock,
    label: 'Office Hours',
    value: 'Sun - Fri: 9:00 AM - 6:00 PM',
    href: null,
  },
];

const MAP_EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1365645382116!2d85.30905057564061!3d27.713069476179317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4e55fced2931f08f%3A0xb1b2172d3b71a8f!2sYak%20Spirit%20Adventures%20Pvt.Ltd.!5e0!3m2!1sen!2sus!4v1782823248502!5m2!1sen!2sus';

export default async function ContactPage() {
  const { banner } = await getPageBanner('contact');
  const heroImage = resolveBannerUrl(banner, pageConfigs.contact.hero.backgroundImage ?? placeholderImages.tour);

  return (
    <>
      <TrekkingStyleHero
        title="Contact Us"
        backgroundImage={heroImage}
      />

      {/* Contact section */}
      <section className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            {/* Contact info */}
            <div className="lg:col-span-2">
              <div className="lg:sticky lg:top-24 space-y-8">
                <div>
                  <h2 className="text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl">
                    Let&apos;s plan your next adventure
                  </h2>
                  <p className="font-medium mt-4 text-gray-600">
                    Have a question or ready to book? Reach out and our team will respond promptly.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactCards.map((card) => {
                    const Icon = card.icon;
                    const content = (
                      <div className="flex items-start gap-4 transition-colors hover:text-yellow">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                            {card.label}
                          </p>
                          <p className="mt-1.5 text-base font-semibold text-text">
                            {card.value}
                          </p>
                        </div>
                      </div>
                    );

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
      <section id="map" className="bg-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-10 text-center">
            <h2 className="text-xl font-extrabold text-navy sm:text-2xl lg:text-3xl">
              Find Us on the Map
            </h2>
            <p className="font-medium mt-2 text-sm sm:text-base text-gray-600">
              Visit our office in Thamel, Kathmandu to start planning your Himalayan journey.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md">
            <iframe
              title="Yakspirit Adventures Office Location - Thamel, Kathmandu"
              src={MAP_EMBED_URL}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-[16/9] w-full sm:aspect-[21/9]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
