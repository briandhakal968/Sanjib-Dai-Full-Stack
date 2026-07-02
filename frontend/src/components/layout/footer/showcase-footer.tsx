/**
 * Showcase Footer
 * @module Components/Layout/ShowcaseFooter
 * @description A unique, visually rich footer rendered below the main content.
 *              Uses only the brand's primary (navy) and secondary (gold/orange)
 *              colors. Features curved hero banner with newsletter, gradient menu
 *              columns with arrow bullets, contact cards with icons, animated
 *              social media pills, and payment methods.
 */

'use client';

import { type ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { navigationConfig } from '@/config/navigation';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Headphones,
} from 'lucide-react';
import { resolveMediaUrl } from '@/lib/utils';

const MEDIA_BASE = '/storage/media/images'

const affiliations = [
  { name: 'Government of Nepal', src: resolveMediaUrl(`${MEDIA_BASE}/affiliations-1672377378.png`), href: 'https://nepal.gov.np/' },
  { name: 'Nepal Tourism Board', src: resolveMediaUrl(`${MEDIA_BASE}/affiliations-1672377464.png`), href: 'https://ntb.gov.np/' },
  { name: 'Nepal Mountaineering Association', src: resolveMediaUrl(`${MEDIA_BASE}/affiliations-1672377668.png`), href: '#' },
  { name: 'EOA', src: resolveMediaUrl(`${MEDIA_BASE}/affiliations-1720683128.jpg`), href: '#' },
] as const

const contactCards = [
  {
    label: 'Call us',
    value: '+977 9851074267',
    href: 'tel:+9779851074267',
    Icon: Phone,
  },
  {
    label: 'Email us',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    Icon: Mail,
  },
  {
    label: 'Visit us',
    value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
    href: Routes.CONTACT,
    Icon: MapPin,
  },
  {
    label: 'Live chat',
    value: 'Online support',
    href: Routes.CONTACT,
    Icon: Headphones,
  },
];

const socialPlatforms = [
  {
    label: 'Facebook',
    href: siteConfig.socialLinks.facebook,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: siteConfig.socialLinks.instagram,
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/9779851074267',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
      </svg>
    ),
  },
];

interface PaymentMethod {
  name: string;
  image: string;
}

const paymentMethods: PaymentMethod[] = [
  { name: 'Visa',         image: '/payment/visa.avif' },
  { name: 'Mastercard',   image: '/payment/master-card.avif' },
  { name: 'American Express', image: '/payment/american-express.avif' },
  { name: 'UnionPay',     image: '/payment/union-pay-logo.avif' },
  { name: 'JCB',          image: '/payment/jcb.avif' },
  { name: 'Discover',     image: '/payment/discover.avif' },
  { name: 'Diners Club',  image: '/payment/dinners-club.avif' },
];

export function ShowcaseFooter(): ReactNode {
  return (
    <section
      className="relative isolate overflow-hidden font-poppins"
      aria-label="Showcase footer"
    >
      {/* ── Main 4-column showcase footer (dark) ── */}
      <div className="relative overflow-hidden bg-secondary">
        {/* Top accent */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-text/20 to-transparent" aria-hidden="true" />

        <div className="relative mx-auto w-full max-w-[1400px] px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-20 lg:pb-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Brand block (4 cols) */}
            <div className="lg:col-span-4">
              <Link href={Routes.HOME} className="inline-block transition-opacity hover:opacity-80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveMediaUrl('/storage/media/images/white-logo.png')}
                  alt={siteConfig.name}
                  className="h-12 w-auto max-w-[220px] object-contain"
                />
              </Link>
              <p className="mt-4 max-w-sm text-sm font-medium leading-relaxed text-white/80">
                Yak Spirit Adventures offers a complete range of Himalayan
                experiences—from gentle trails to the highest summits—making
                adventure accessible to every explorer.
              </p>

              {/* Social pills (unified subtle background) */}
              <div className="mt-6 flex flex-wrap gap-2">
                {socialPlatforms.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank" rel="noopener noreferrer"
                    aria-label={label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.07] text-white shadow-md transition-all duration-300 hover:scale-110 hover:bg-white/[0.15] hover:shadow-lg"
                  >
                    <span className="sr-only">{label}</span>
                    {icon}
                  </a>
                ))}
              </div>

              {/* Payment methods */}
              <div className="mt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  International Payment System
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-0">
                  {paymentMethods.map((method) => (
                    <span
                      key={method.name}
                      title={method.name}
                      className="flex h-7 w-12 items-center justify-center overflow-hidden rounded-[5px] p-0.5"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={method.image}
                        alt={method.name}
                        className="h-full w-full rounded-[5px] object-contain"
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Link columns (5 cols) */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-5">
              {navigationConfig.footer.slice(0, 1).map((section) => (
                <div key={section.title ?? section.links[0]?.href}>
                  <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-white">
                    <span className="h-1.5 w-6 rounded-full bg-yellow" />
                    {section.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 text-sm font-medium leading-relaxed text-white/80 transition-colors hover:text-yellow"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5 -translate-y-px text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-[-2px] group-hover:text-yellow" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Explore (custom links) */}
              <div>
                <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-white">
                  <span className="h-1.5 w-6 rounded-full bg-yellow" />
                  Explore
                </h3>
                <ul className="space-y-2.5">
                  {[
                    { label: 'Trekking', href: Routes.TREKKING },
                    { label: 'Peak Climbing', href: Routes.PEAK_CLIMBING },
                    { label: 'Mountain Biking', href: Routes.MOUNTAIN_BIKING },
                    { label: 'Plan Your Trip', href: Routes.CUSTOM_BOOKING },
                    { label: 'About Us', href: Routes.ABOUT },
                  ].map((link) => (
                    <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group inline-flex items-center gap-1.5 text-sm font-medium leading-relaxed text-white/80 transition-colors hover:text-yellow"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5 -translate-y-px text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-[-2px] group-hover:text-yellow" />
                          {link.label}
                        </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact cards (3 cols) */}
            <div className="lg:col-span-3">
              <h3 className="mb-4 flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-white">
                <span className="h-1.5 w-6 rounded-full bg-yellow" />
                Reach us
              </h3>
              <div className="space-y-3">
                {contactCards.map(({ label, value, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="group flex items-center gap-3 transition-all duration-300 hover:opacity-80"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-text shadow-md transition-all duration-300 group-hover:scale-110">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/60">
                        {label}
                      </div>
                      <div className="truncate text-sm font-medium leading-relaxed text-white">
                        {value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Affiliations bar ── */}
      <div className="relative overflow-hidden bg-secondary">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden="true" />
        </div>
        <div className="relative mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <h3 className="mb-6 text-center text-xs font-black uppercase tracking-[0.2em] text-white">
            Affiliations
          </h3>
          <div className="grid grid-cols-4 items-center justify-items-center gap-3 sm:gap-4">
            {affiliations.map(({ name, src, href }) => {
              const inner = (
                <Image
                  src={src}
                  alt={name}
                  width={120}
                  height={60}
                  className="h-10 w-full max-w-[100px] object-contain sm:h-12 sm:max-w-[120px]"
                />
              )
              return href === '#' ? (
                <div key={name} className="flex h-16 w-full items-center justify-center rounded-lg bg-white p-2" title={name}>
                  {inner}
                </div>
              ) : (
                <a
                  key={name}
                  href={href}
                  target="_blank" rel="noopener noreferrer"
                  className="flex h-16 w-full items-center justify-center rounded-lg bg-white p-2 opacity-80 transition-opacity hover:opacity-100"
                  title={name}
                >
                  {inner}
                </a>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Copyright bar ── */}
      <div className="relative overflow-hidden bg-secondary">
        <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/30 to-transparent" aria-hidden="true" />
        </div>
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-col items-center gap-2 px-4 py-6 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-white">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
