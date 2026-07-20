/**
 * Sanjib Profile — Featured founder profile section with image collage.
 * Used on the Our Team page to introduce Sanjib, the founder.
 */
'use client';

import { type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  MapPin,
  Clock,
  Compass,
  Mail,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Routes } from '@/constants/routes';

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

interface InfoField {
  icon: JSX.Element;
  label: string;
  value: string;
  href?: string;
}

const infoFields: InfoField[] = [
  {
    icon: <Briefcase className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />,
    label: 'Role',
    value: 'Founder & Lead Guide',
  },
  {
    icon: <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />,
    label: 'Based In',
    value: 'Kathmandu, Nepal',
  },
  {
    icon: <Clock className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />,
    label: 'Experience',
    value: '19+ Years',
  },
  {
    icon: <Compass className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />,
    label: 'Specialties',
    value: 'Trekking, Climbing, Biking',
  },
  {
    icon: <Mail className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />,
    label: 'Email',
    value: 'sanjib.machang@gmail.com',
    href: 'mailto:sanjib.machang@gmail.com',
  },
];

export function SanjibProfile(): JSX.Element {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: easeOut }}
      className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Image collage */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/team/sanjib-1.jpg"
                    alt="Sanjib - Founder"
                    fill
                    sizes="(max-width: 1024px) 33vw, 20vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src="/team/sanjib-5.jpeg"
                    alt="Sanjib on expedition"
                    fill
                    sizes="(max-width: 1024px) 33vw, 20vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-6 sm:space-y-4 sm:pt-12">
                <div className="relative aspect-square overflow-hidden rounded-2xl">
                  <Image
                    src="/team/sanjib-2.jpg"
                    alt="Sanjib guiding"
                    fill
                    sizes="(max-width: 1024px) 33vw, 20vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/team/sanjib-4.jpg"
                    alt="Sanjib in the Himalayas"
                    fill
                    sizes="(max-width: 1024px) 33vw, 20vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="space-y-3 pt-12 sm:space-y-4 sm:pt-24">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="/team/sanjib-6.webp"
                    alt="Sanjib in the mountains"
                    fill
                    sizes="(max-width: 1024px) 33vw, 20vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-2 z-10 hidden h-20 w-20 -rotate-12 items-center justify-center rounded-full border-2 border-yellow bg-white shadow-lg sm:bottom-6 sm:right-4 sm:flex sm:h-28 sm:w-28">
              <span className="text-center text-[10px] font-black uppercase leading-tight tracking-widest text-yellow sm:text-xs">
                Founder
                <br />&amp; Lead Guide
              </span>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
          >
            {/* Greeting + Name */}
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-yellow sm:w-12" aria-hidden="true" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow sm:text-sm">
                Hi There!
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl">
              I&rsquo;m <span className="text-yellow">Sanjib</span>.
            </h2>

            {/* Bio */}
            <p className="mt-5 text-sm font-medium leading-relaxed text-gray-600 sm:mt-6 sm:text-base">
              The outdoors is where I feel most alive. I&rsquo;m passionate about
              hiking in the mountains, riding mountain bike trails, climbing
              high-altitude Himalayan peaks, and trail running. Adventure
              isn&rsquo;t just what I do — it&rsquo;s who I am.
            </p>

            {/* Info fields */}
            <dl className="mt-7 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
              {infoFields.map((field) => (
                <div
                  key={field.label}
                  className="flex items-start gap-3 rounded-xl border border-gray-200 bg-gray-50 p-3 sm:p-4"
                >
                  <span
                    className={cn(
                      'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full',
                      'bg-yellow/10 text-yellow',
                    )}
                  >
                    {field.icon}
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 sm:text-xs">
                      {field.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-extrabold text-navy sm:text-base">
                      {field.href ? (
                        <a href={field.href} className="hover:underline">
                          {field.value}
                        </a>
                      ) : (
                        field.value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* CTA */}
            <div className="mt-7 sm:mt-8">
              <Link
                href={Routes.ABOUT}
                className="inline-flex items-center gap-2 rounded-full bg-yellow px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-yellow/90 sm:text-sm"
              >
                More Information
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

SanjibProfile.displayName = 'SanjibProfile';
