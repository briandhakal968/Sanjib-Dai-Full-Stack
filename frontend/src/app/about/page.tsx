/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: About page for Yakspirit Adventures.
 *              Redesigned with a fresh layout: hero, story, mission/vision,
 *              values, stats, team, and contact CTA.
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { pageConfigs } from '@/config/pages';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
import { tourImages, teamImages } from '@/config/demo-images';
import { getPageBanner, resolveBannerUrl } from '@/lib/cms';
import {
  Shield,
  Heart,
  Globe,
  Compass,
  Award,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from 'lucide-react';

/** Force server-side rendering so CMS updates are reflected immediately. */
export const dynamic = 'force-dynamic';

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

const values = [
  {
    icon: Shield,
    title: 'Safety Above All',
    description:
      'Every journey is planned with rigorous safety protocols, certified guides, and reliable support systems.',
  },
  {
    icon: Heart,
    title: 'Traveler-Centered',
    description:
      'We listen first, then design experiences that match your pace, interests, and comfort level.',
  },
  {
    icon: Globe,
    title: 'Responsible Tourism',
    description:
      'We partner with local communities and minimize our footprint to protect the Himalayas for future generations.',
  },
  {
    icon: Compass,
    title: 'Authentic Experiences',
    description:
      'From hidden trails to village homestays, we go beyond the obvious to show you the real Nepal.',
  },
];

const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '8,000+', label: 'Happy Travelers' },
  { value: '120+', label: 'Curated Itineraries' },
  { value: '25+', label: 'Expert Guides' },
];

const team = [
  {
    name: 'Rajan Sharma',
    role: 'Founder & Lead Guide',
    image: teamImages.rajan,
  },
  {
    name: 'Sunita Rai',
    role: 'Operations Manager',
    image: teamImages.sunita,
  },
  {
    name: 'Prakash Gurung',
    role: 'Senior Trekking Guide',
    image: teamImages.prakash,
  },
];

export default async function AboutPage() {
  const { banner } = await getPageBanner('about');
  const heroImage = resolveBannerUrl(banner, pageConfigs.about.hero.backgroundImage ?? tourImages.everestBaseCamp);

  return (
    <>
      <TrekkingStyleHero
        title="About Us"
        backgroundImage={heroImage}
      />

      <main className="overflow-hidden font-poppins">
        {/* Story */}
        <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-center gap-16 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
                  Our Story
                </span>
                <h2 className="text-3xl font-extrabold leading-tight text-navy-900 sm:text-4xl lg:text-5xl">
                  Born in the Himalayas, built for explorers.
                </h2>
                <div className="mt-6 space-y-4 text-gray-600">
                  <p>
                    Yakspirit Adventures started with a simple idea: that every traveler deserves a
                    safe, authentic, and unforgettable journey through Nepal. What began as a small
                    team of passionate guides has grown into a full-service adventure company.
                  </p>
                  <p>
                    Today we craft treks, peak climbs, mountain biking trips, and cultural tours
                    across the Everest, Annapurna, Langtang, Manaslu, Mustang, and Kanchenjunga
                    regions. Our roots remain local, and our standards remain world-class.
                  </p>
                </div>
                <div className="mt-8">
                  <Link
                    href={Routes.CONTACT}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FD4620] px-6 py-3 font-bold text-white transition-colors hover:bg-[#ca3719]"
                  >
                    Meet the team
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                      <Image
                        src={tourImages.annapurnaSanctuary}
                        alt="Annapurna Sanctuary"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src={tourImages.langtangValley}
                        alt="Langtang Valley"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      <Image
                        src={tourImages.muktinathTemple}
                        alt="Muktinath Temple"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                      <Image
                        src={tourImages.manaslu}
                        alt="Manaslu Region"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="bg-gray-50 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
                Why We Exist
              </span>
              <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Mission & Vision
              </h2>
            </div>

            <div className="relative grid gap-8 lg:grid-cols-2">
              {/* Connecting line on desktop */}
              <div className="absolute left-1/2 top-1/2 hidden h-px w-24 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-gold-400 to-transparent lg:block" />

              {/* Mission card */}
              <div className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl sm:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold-100/50 transition-transform group-hover:scale-110" />
                <div className="relative">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-lg shadow-gold-500/30">
                    <Compass className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-navy-900">Our Mission</h3>
                  <p className="mt-4 leading-relaxed text-gray-600">
                    To open the wonders of Nepal to travelers from around the world through carefully
                    planned, safe, and culturally respectful adventures. We believe the mountains are
                    for everyone, and we make them accessible without compromising on quality or care.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-gold-500">
                    <span>Explore with purpose</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>

              {/* Vision card */}
              <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-8 text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl sm:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 transition-transform group-hover:scale-110" />
                <div className="relative">
                  <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-white/20 to-white/5 text-gold-400 shadow-lg backdrop-blur-sm">
                    <Award className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-extrabold">Our Vision</h3>
                  <p className="mt-4 leading-relaxed text-gray-300">
                    To be the most trusted name in Himalayan travel — known for genuine hospitality,
                    expert guidance, and sustainable practices that protect the landscapes and
                    communities we are privileged to visit.
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-gold-400">
                    <span>Leading with trust</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Timeline */}
        <section className="bg-navy-900 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-gold-400">
                What We Stand For
              </span>
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                Our Core Values
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-gray-300">
                The principles that guide every trek, climb, and journey we design.
              </p>
            </div>

            <div className="relative space-y-10">
              {/* Vertical connecting line */}
              <div className="absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-gold-400 via-gold-500 to-gold-400 md:left-1/2 md:-translate-x-1/2" />

              {values.map((value, index) => {
                const Icon = value.icon;
                const stepNumber = String(index + 1).padStart(2, '0');

                return (
                  <div
                    key={value.title}
                    className="relative pl-24 md:pl-0"
                  >
                    {/* Timeline node */}
                    <div className="absolute left-8 top-0 z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-navy-900 bg-gradient-to-br from-gold-400 to-gold-600 text-white shadow-lg shadow-gold-500/30 md:left-1/2">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>

                    {/* Content card */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-gold-400/50 hover:bg-white/10 sm:p-8 md:mx-auto md:w-2/3">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-gold-400">
                          {stepNumber}
                        </span>
                        <div className="h-px flex-1 bg-white/10" />
                      </div>
                      <h3 className="mt-4 text-xl font-extrabold text-white sm:text-2xl">
                        {value.title}
                      </h3>
                      <p className="mt-3 leading-relaxed text-gray-300">
                        {value.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-navy-900 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2">
                  <p className="text-4xl font-extrabold text-gold-400 sm:text-5xl">{stat.value}</p>
                  <p className="text-sm font-semibold uppercase tracking-wider text-white/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="bg-gray-50 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-gold-500">
                The People Behind the Journeys
              </span>
              <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Meet Our Team
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Experienced guides, dedicated planners, and lifelong Himalayan enthusiasts.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-navy-900">{member.name}</h3>
                    <p className="text-sm font-medium text-gold-500">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-white px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-3xl bg-gray-50">
              <div className="grid lg:grid-cols-2">
                <div className="relative hidden lg:block">
                  <Image
                    src={tourImages.everestBaseCamp}
                    alt="Everest Base Camp"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-navy-900/30" />
                </div>
                <div className="p-8 sm:p-12 lg:p-16">
                  <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
                    Ready to explore Nepal?
                  </h2>
                  <p className="mt-4 text-gray-600">
                    Whether you are planning your first trek or your next summit, we are here to
                    help. Reach out and let us build your perfect Himalayan adventure.
                  </p>

                  <div className="mt-8 space-y-4">
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="flex items-center gap-3 text-gray-700 transition-colors hover:text-gold-500"
                    >
                      <Phone className="h-5 w-5 text-gold-500" />
                      <span className="font-semibold">{siteConfig.phone}</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-3 text-gray-700 transition-colors hover:text-gold-500"
                    >
                      <Mail className="h-5 w-5 text-gold-500" />
                      <span className="font-semibold">{siteConfig.email}</span>
                    </a>
                    <div className="flex items-center gap-3 text-gray-700">
                      <MapPin className="h-5 w-5 text-gold-500" />
                      <span className="font-semibold">
                        {siteConfig.address.street}, {siteConfig.address.city}, Nepal
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Link
                      href={Routes.CONTACT}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#FD4620] px-6 py-3 font-bold text-white transition-colors hover:bg-[#ca3719]"
                    >
                      Get in touch
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
