import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { DEFAULT_SEO } from '@/constants/seo';
import { Routes } from '@/constants/routes';
import { placeholderImages, teamImages } from '@/config/demo-images';
import { TrekkingStyleHero } from '@/components/layout/hero/trekking-style-hero';
export function generateMetadata(): Metadata {
  return {
    title: `Our Team - ${siteConfig.name}`,
    description: `Meet the experienced guides, planners, and hospitality team behind ${siteConfig.name}.`,
    keywords: DEFAULT_SEO.keywords,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title: `Our Team - ${siteConfig.name}`,
      description: `Meet the experienced guides, planners, and hospitality team behind ${siteConfig.name}.`,
      url: `${siteConfig.url}${Routes.OUR_TEAM}`,
      siteName: siteConfig.name,
      locale: 'en_US',
      type: 'website',
      images: [{ url: placeholderImages.tour }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Our Team - ${siteConfig.name}`,
      description: `Meet the experienced guides, planners, and hospitality team behind ${siteConfig.name}.`,
      images: [placeholderImages.tour],
    },
    alternates: {
      canonical: `${siteConfig.url}${Routes.OUR_TEAM}`,
    },
  };
}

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
  {
    name: 'Mingma Sherpa',
    role: 'High-Altitude Guide',
    image: placeholderImages.tour,
  },
  {
    name: 'Anjali Poudel',
    role: 'Cultural Tour Specialist',
    image: placeholderImages.destination,
  },
  {
    name: 'Dorje Tamang',
    role: 'Peak Climbing Guide',
    image: placeholderImages.tour,
  },
  {
    name: 'Pema Dolma',
    role: 'Client Experience Coordinator',
    image: placeholderImages.destination,
  },
];

export default function OurTeamPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white font-poppins">
      <TrekkingStyleHero
        title="Our Team"
        backgroundImage={placeholderImages.tour}
      />

      {/* Team Grid */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Our Team
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-extrabold text-navy-900">{member.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-gold-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
