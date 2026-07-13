'use client'

import { type JSX } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { siteConfig } from '@/config/site'
import { Routes } from '@/constants/routes'
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Target,
  Eye,
} from 'lucide-react'
import type { tourImages, teamImages } from '@/config/demo-images'
import { RandomAboutImages } from './random-about-images'

interface AboutContentProps {
  heroImage: string
  tourImages: typeof tourImages
}

function BentoValue({
  value,
  span,
  gradient,
  iconClass,
}: {
  value: { icon: React.ElementType; title: string; description: string }
  span: string
  gradient: string
  iconClass: string
}): JSX.Element {
  const Icon = value.icon

  return (
    <div
      className={`group relative isolate overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.06] sm:p-8 ${span}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
        aria-hidden="true"
      />
      <div className="relative flex items-center">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110 ${iconClass}`}
        >
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      </div>
      <h3 className="relative mt-6 text-xl font-black uppercase tracking-tight text-white sm:text-2xl lg:text-3xl">
        {value.title}
      </h3>
      <p className="font-medium relative mt-3 max-w-md text-sm leading-relaxed text-gray-300 sm:text-base">
        {value.description}
      </p>
      <div className="relative mt-6 flex items-center gap-2">
        <span className="h-px w-6 bg-white/30" />
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
          Core value
        </span>
      </div>
    </div>
  )
}

export function AboutContent({ heroImage, tourImages: images }: AboutContentProps): JSX.Element {
  return (
    <main className="overflow-hidden font-poppins">
      {/* Story */}
      <section className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <motion.div
          className="mx-auto max-w-7xl"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              className="order-2 lg:order-1"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-yellow">
                Our Story
              </span>
              <h2 className="text-xl font-extrabold leading-tight text-navy sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                Born in the Himalayas, built for explorers.
              </h2>
              <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-sm text-gray-600 sm:text-base">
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
                <p>
                  From your first message to the moment you cross the finish line of your journey,
                  our team handles every detail — permits, logistics, guides, and the small
                  touches that turn a trip into a memory that lasts a lifetime.
                </p>
              </div>
              <div className="mt-6 sm:mt-8">
                <Link
                  href={Routes.OUR_TEAM}
                  className="inline-flex items-center gap-2 rounded-lg bg-yellow px-5 sm:px-6 py-3 text-sm font-bold text-white"
                >
                  Meet the team
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="order-1 lg:order-2"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <RandomAboutImages
                count={4}
                specificImages={[
                  'https://api.sbfurniturehub.com/storage/media/images/upper-mustagn-biking-1.webp',
                  'https://api.sbfurniturehub.com/storage/media/images/everest-img-8.webp',
                  'https://api.sbfurniturehub.com/storage/media/images/everest-img5.webp',
                  'https://api.sbfurniturehub.com/storage/media/images/manaslu-tsum-img-1.webp',
                ]}
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative isolate overflow-hidden bg-gradient-to-br from-amber-50/40 via-white to-rose-50/30 px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gradient-to-br from-amber-200/30 to-rose-200/20 blur-3xl" />
          <div className="absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-gradient-to-br from-rose-200/30 to-amber-200/20 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(45deg, transparent 49%, #031640 49%, #031640 51%, transparent 51%)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center sm:mb-12 lg:mb-16">
            <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-yellow">
              Why We Exist
            </span>
            <h2 className="text-xl font-extrabold text-navy sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
              Mission &amp; Vision
            </h2>
            <div className="mx-auto mt-5 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-yellow" />
              <span className="h-2 w-2 rotate-45 bg-yellow" />
              <span className="h-px w-12 bg-yellow" />
            </div>
          </div>

          <div className="relative grid items-stretch gap-0 lg:grid-cols-2 lg:divide-x lg:divide-dashed lg:divide-yellow/40">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
              aria-hidden="true"
            >
              <div className="flex h-20 w-20 -rotate-90 items-center justify-center rounded-full border-2 border-yellow/40 bg-white shadow-lg">
                <span className="rotate-90 text-[10px] font-bold uppercase tracking-widest text-yellow">
                  Our Why
                </span>
              </div>
            </div>

            <div className="group relative px-4 py-8 sm:px-6 sm:py-10 lg:px-12 lg:py-16">
              <div
                className="pointer-events-none absolute -right-4 top-0 select-none text-[10rem] font-black leading-none text-text/[0.06] sm:text-[14rem] lg:text-[18rem]"
                aria-hidden="true"
              >
                M
              </div>
              <div className="relative flex items-baseline gap-3 sm:gap-4">
                <span className="text-5xl font-black leading-none text-yellow sm:text-6xl lg:text-8xl">01</span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-yellow">
                    What we do
                  </span>
                  <span className="text-xs text-gray-500">Today, every day.</span>
                </div>
              </div>
              <div className="relative mt-6 sm:mt-8 flex items-center gap-3">
                <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-br from-yellow to-yellow text-white shadow-lg shadow-yellow/40">
                  <Target className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-navy sm:text-3xl lg:text-4xl">
                  Mission
                </h3>
              </div>
              <div className="relative mt-6 sm:mt-8">
                <span
                  className="absolute -left-1 -top-3 text-4xl font-black leading-none text-yellow/30 sm:text-5xl lg:text-7xl"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="relative pl-4 sm:pl-6 text-sm font-medium leading-relaxed text-navy sm:text-base lg:text-lg xl:text-xl">
                  To open the wonders of Nepal to travelers from around the world through
                  carefully planned, safe, and culturally respectful adventures. We believe the
                  mountains are for everyone.
                </p>
              </div>
              <div className="relative mt-4 sm:mt-6 flex items-center gap-3 pl-4 sm:pl-6">
                <div className="h-px flex-1 bg-yellow" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-yellow">
                  Explore with purpose
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-yellow transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="group relative overflow-hidden bg-gradient-to-br from-text via-text to-indigo-900 px-4 py-8 sm:px-6 sm:py-10 lg:px-12 lg:py-16">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, white 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <div
                className="pointer-events-none absolute -right-4 top-0 select-none text-[10rem] font-black leading-none text-white/[0.05] sm:text-[14rem] lg:text-[18rem]"
                aria-hidden="true"
              >
                V
              </div>
              <div
                className="pointer-events-none absolute -right-20 top-1/2 h-48 w-48 sm:h-64 sm:w-64 -translate-y-1/2 rounded-full bg-yellow/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex items-baseline gap-3 sm:gap-4">
                <span className="text-5xl font-black leading-none text-yellow sm:text-6xl lg:text-8xl">02</span>
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-yellow">
                    Where we&apos;re headed
                  </span>
                  <span className="text-xs text-white/50">Always forward.</span>
                </div>
              </div>
              <div className="relative mt-6 sm:mt-8 flex items-center gap-3">
                <span className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-yellow/40 bg-gradient-to-br from-yellow/20 to-yellow/10 text-yellow shadow-lg backdrop-blur-sm">
                  <Eye className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Vision
                </h3>
              </div>
              <div className="relative mt-6 sm:mt-8">
                <span
                  className="absolute -left-1 -top-3 text-4xl font-black leading-none text-yellow/40 sm:text-5xl lg:text-7xl"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="relative pl-4 sm:pl-6 text-sm font-medium leading-relaxed text-white sm:text-base lg:text-lg xl:text-xl">
                  To be the most trusted name in Himalayan travel — known for genuine hospitality,
                  expert guidance, and sustainable practices that protect the landscapes and
                  communities we are privileged to visit.
                </p>
              </div>
              <div className="relative mt-4 sm:mt-6 flex items-center gap-3 pl-4 sm:pl-6">
                <div className="h-px flex-1 bg-yellow/60" />
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-yellow">
                  Leading with trust
                </span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-yellow transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          <div className="mt-10 sm:mt-16 flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-yellow" />
            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-yellow">
              Est. 2009 · Kathmandu, Nepal
            </span>
            <span className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-yellow" />
          </div>
        </div>
      </motion.section>

      {/* Contact CTA */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-50">
            <div className="grid lg:grid-cols-2">
              <div className="relative hidden lg:block">
                <Image
                  src="/about/ready-to-explore.webp"
                  alt="Ready to explore Nepal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20" />
              </div>
              <div className="p-5 sm:p-8 md:p-10 lg:p-16">
                <h2 className="text-xl font-extrabold text-navy sm:text-2xl md:text-3xl lg:text-4xl">
                  Ready to explore Nepal?
                </h2>
                <p className="font-medium mt-3 sm:mt-4 text-sm text-gray-600">
                  Whether you are planning your first trek or your next summit, we are here to
                  help. Reach out and let us build your perfect Himalayan adventure.
                </p>
                <div className="mt-5 sm:mt-8 space-y-2 sm:space-y-4">
                  <a
                    href="tel:+9779851074267"
                    className="flex items-center gap-3 text-sm text-gray-700 transition-colors hover:text-yellow sm:text-base"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-yellow" />
                    <span className="font-semibold">+977 9851074267</span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 text-sm text-gray-700 transition-colors hover:text-yellow sm:text-base"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-yellow" />
                    <span className="font-semibold">{siteConfig.email}</span>
                  </a>
                  <div className="flex items-center gap-3 text-sm text-gray-700 sm:text-base">
                    <MapPin className="h-5 w-5 shrink-0 text-yellow" />
                    <span className="font-semibold">
                      {siteConfig.address.street}, {siteConfig.address.city}, Nepal
                    </span>
                  </div>
                </div>
                <div className="mt-5 sm:mt-8">
                  <Link
                    href={Routes.CONTACT}
                    className="inline-flex items-center gap-2 rounded-lg bg-yellow px-5 sm:px-6 py-3 text-sm font-bold text-white"
                  >
                    Get in touch
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  )
}
