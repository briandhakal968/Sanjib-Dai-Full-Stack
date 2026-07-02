'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Routes } from '@/constants/routes';
import { heroImages, placeholderImages } from '@/config/demo-images';

interface AboutMegaMenuProps {
  onNavigate?: () => void;
}

interface AboutCard {
  label: string;
  description: string;
  href: string;
  image: string;
}

const aboutCards: AboutCard[] = [
  {
    label: 'Our Team',
    description: 'Meet the passionate team behind Yak Spirit Adventures.',
    href: Routes.OUR_TEAM,
    image: '/storage/media/images/about-img.webp',
  },
  {
    label: 'Blog',
    description: 'Stories, route guides, and insights from the Himalayas.',
    href: Routes.BLOG,
    image: '/about/about-main.jpeg',
  },
  {
    label: 'FAQ',
    description: 'Quick answers to the most common traveler questions.',
    href: Routes.FAQ,
    image: '/faq/faq-banner.webp',
  },
  {
    label: 'Useful Info',
    description: 'Visas, weather, gear, culture, and travel essentials.',
    href: Routes.USEFUL_INFO,
    image: '/useful-info/usefull-info-banner.webp',
  },
];

export function AboutMegaMenu({ onNavigate }: AboutMegaMenuProps): ReactNode {
  return (
    <div
      className="absolute left-1/2 top-full z-50 mt-0 w-[960px] -translate-x-1/2 rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl"
      role="menu"
    >
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-navy">
          About Yakspirit Adventures
        </h3>
        <Link
          href={Routes.ABOUT}
          onClick={onNavigate}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#d9991a] transition-colors hover:text-[#b37a12]"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <p className="mb-4 text-xs font-medium italic text-gray-600 sm:text-sm">
        Meet the passionate team behind Yak Spirit Adventures.
      </p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {aboutCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            onClick={onNavigate}
            className="group block overflow-hidden rounded-xl border-2 border-gray-300 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            role="menuitem"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={card.image}
                alt={card.label}
                fill
                sizes="(max-width: 768px) 80vw, 220px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="p-3">
              <h4 className="text-sm font-extrabold text-navy group-hover:text-[#d9991a]">
                {card.label}
              </h4>
              <p className="mt-1 text-[11px] font-medium leading-snug text-gray-600">
                {card.description}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-4 border-t border-gray-100 pt-3 text-center">
        <Link
          href={Routes.ABOUT}
          onClick={onNavigate}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy transition-colors hover:text-[#d9991a]"
        >
          Learn More About Us
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
