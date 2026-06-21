/**
 * Enterprise footer component
 * @module Components/Layout/Footer
 * @description Full-featured footer with company info, quick links, services,
 * support, contact details, social media, payment methods, copyright, and a
 * back-to-top button.
 */

'use client';

import { type ReactNode, useCallback } from 'react';
import Link from 'next/link';
import { FooterLinks } from './footer-links';
import { siteConfig } from '@/config/site';
import { Routes } from '@/constants/routes';
import { navigationConfig } from '@/config/navigation';
import {
  ArrowUpToLine,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

/** Social media icon mapping */
const socialIcons = [
  { label: 'Facebook', href: siteConfig.socialLinks.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: siteConfig.socialLinks.instagram, Icon: InstagramIcon },
  { label: 'Twitter', href: siteConfig.socialLinks.twitter, Icon: TwitterIcon },
  { label: 'Youtube', href: siteConfig.socialLinks.youtube, Icon: YoutubeIcon },
];

function FacebookIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }): ReactNode {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
    </svg>
  );
}

/** Contact information */
const contactDetails = [
  {
    label: 'Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    Icon: Phone,
  },
  {
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    Icon: Mail,
  },
  {
    label: 'Address',
    value: `${siteConfig.address.street}, ${siteConfig.address.city}`,
    Icon: MapPin,
  },
];

/**
 * Full-featured enterprise footer with multiple columns, social media icons,
 * payment methods, copyright, and back-to-top button.
 */
export function Footer(): ReactNode {
  const scrollToTop = useCallback((): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <footer className="border-t border-[#1e3a5f] bg-[#0a192f] font-poppins text-gray-300">
      <div className="px-4 pt-12 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
        {/* Main grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-14">
          {/* Company info */}
          <div>
            <Link
              href={Routes.HOME}
              className="text-lg font-bold text-white"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-3 text-sm leading-loose text-gray-400">
              {siteConfig.description}
            </p>

            {/* Social icons */}
            <div className="mt-5 flex items-center gap-2">
              {socialIcons.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full p-2 text-gray-400 transition-colors hover:bg-[#1e293b] hover:text-white"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation sections from config */}
          {navigationConfig.footer.map((section) => (
            <div key={section.title} className="lg:px-2">
              <FooterLinks
                title={section.title ?? ''}
                links={section.links.map((link) => ({
                  label: link.label,
                  href: link.href,
                }))}
              />
            </div>
          ))}

          {/* Contact */}
          <div className="lg:px-2">
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3">
              {contactDetails.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-start gap-2 text-sm text-gray-400 transition-colors hover:text-white"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{value}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 h-px w-full bg-[#1e3a5f]" />

        {/* Copyright */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </div>

      {/* Back to top button */}
      <button
        type="button"
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg transition-colors hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        aria-label="Back to top"
      >
        <ArrowUpToLine className="h-5 w-5" />
      </button>
    </footer>
  );
}
