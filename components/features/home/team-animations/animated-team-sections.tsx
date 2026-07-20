'use client'

import { Fragment, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, MapPin, Award, Mountain, Globe, CheckCircle2, Mail } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/cn'

/**
 * Parse inline `*bold*` markers into React spans.
 */
function renderInline(text: string): ReactNode {
  const parts = text.split(/(\*[^*]+\*)/g)
  return parts.map((part, i) => {
    if (/^\*[^*]+\*$/.test(part)) {
      return (
        <strong key={i} className="font-extrabold text-navy">
          {part.slice(1, -1)}
        </strong>
      )
    }
    return <Fragment key={i}>{part}</Fragment>
  })
}

/**
 * Render a multi-line `fullBio` string:
 *  - Lines starting with `•` (with any leading zero-width/space chars) become
 *    bullet list items with a yellow check.
 *  - Other lines become paragraphs.
 *  - All lines support `*bold*` inline.
 */
function renderFullBio(bio: string): ReactNode {
  const lines = bio.split(/\r?\n/)
  const blocks: Array<{ type: 'list' | 'para'; lines: string[] }> = []
  for (const raw of lines) {
    const line = raw.replace(/^[\s•⁠]+/, '').trim()
    if (!line) continue
    if (raw.trim().startsWith('•')) {
      const last = blocks[blocks.length - 1]
      if (last && last.type === 'list') last.lines.push(line)
      else blocks.push({ type: 'list', lines: [line] })
    } else {
      const last = blocks[blocks.length - 1]
      if (last && last.type === 'para') last.lines.push(line)
      else blocks.push({ type: 'para', lines: [line] })
    }
  }
  return (
    <div className="space-y-4">
      {blocks.map((block, bi) =>
        block.type === 'list' ? (
          <ul key={bi} className="space-y-3">
            {block.lines.map((item, li) => (
              <li
                key={li}
                className="flex items-start gap-2 text-sm leading-relaxed text-gray-700 sm:text-base"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow/15 text-yellow">
                  <CheckCircle2 className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{renderInline(item)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={bi} className="text-sm leading-relaxed text-gray-700 sm:text-base">
            {renderInline(block.lines.join(' '))}
          </p>
        ),
      )}
    </div>
  )
}

export interface PersonData {
  name: string
  intro: string
  shortIntro: string
  role: string
  basedIn: string
  experience: string
  specialties: string
  email?: string
  image: string
  strengthsLeft: string[]
  strengthsRight: string[]
  lifeTitle?: string
  lifeSubtitle?: string
  lifeDescription?: string
  /**
   * Long-form bio shown in the "More Information" modal. Supports `*bold*`
   * segments and `•` / `-` line prefixes for bulleted lists. Lines not
   * prefixed with a bullet are rendered as paragraphs.
   */
  fullBio?: string
  galleryImages: string[]
  rightImage?: string
  facebook?: string
  instagram?: string
}

export interface TeamMember {
  data: PersonData
  personIndex: number
}

export function TeamIntroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="bg-white px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      <div className="mx-auto max-w-7xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-yellow sm:text-sm"
        >
          Our Team
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-4 text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl"
        >
          The People Behind Every Journey
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-medium mx-auto max-w-3xl text-base leading-relaxed text-gray-700 sm:text-lg"
        >
          Behind every unforgettable Himalayan adventure is a team of passionate, experienced, and dedicated individuals. Our guides, planners, and cultural specialists work together to ensure every trekker feels safe, supported, and inspired — from the moment you inquire to the day you return home.
        </motion.p>
      </div>
    </motion.section>
  )
}

export function PersonHeroSection({ data, personIndex }: TeamMember) {
  const strengths = [
    { icon: Briefcase, title: 'Role', value: data.role },
    { icon: MapPin, title: 'Based In', value: data.basedIn },
    { icon: Award, title: 'Experience', value: data.experience },
    { icon: Mountain, title: 'Specialties', value: data.specialties },
  ]

  if (data.email) {
    strengths.push({ icon: Mail, title: 'Email', value: data.email })
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative bg-white py-3 sm:py-4 lg:py-5"
    >
      <div
        className="flex w-full flex-col gap-3 sm:gap-4"
        style={{ padding: '1%' }}
      >
        <div className="rounded-2xl border-2 border-yellow/70 bg-white px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14">
          <div className="grid w-full items-stretch gap-4 sm:gap-6 md:grid-cols-3 md:gap-5 lg:gap-6">

            {/* Column 1: Image with Languages & Social */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative order-1 flex h-full min-h-[280px] items-center justify-center overflow-hidden rounded-2xl sm:min-h-[360px] md:min-h-[440px] lg:min-h-[520px]"
            >
              <Image
                src={data.rightImage ?? data.galleryImages?.[0] ?? data.image}
                alt={`${data.name} in the field`}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className={cn('object-cover', data.name === 'Sanjib' && 'scale-x-[-1]')}
                loading="lazy"
              />

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12 sm:p-5 sm:pt-16 md:p-6 md:pt-20">
                <div className="mb-3">
                  <h4 className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/80">
                    <Globe className="h-3 w-3" />
                    Languages
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {['Nepali', 'English', data.name === 'Sanjib' ? 'Hindi' : 'Hindi'].map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {data.facebook || data.instagram ? (
                  <div>
                    <h4 className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-white/80">
                      Social
                    </h4>
                    <div className="flex gap-2">
                      {data.facebook && (
                        <a
                          href={data.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110 hover:bg-blue-600"
                          aria-label={`${data.name} Facebook`}
                        >
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                          </svg>
                        </a>
                      )}
                      {data.instagram && (
                        <a
                          href={data.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110"
                          aria-label={`${data.name} Instagram`}
                        >
                          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
            </motion.div>

            {/* Column 2: Experience & Achievements (fullBio inline) */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
              className="order-3 flex h-full flex-col items-start justify-center"
            >
              {data.fullBio && (
                <div className="w-full rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
                  <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500">
                    <Award className="h-3.5 w-3.5 text-yellow" />
                    Experience & Achievements
                  </h4>
                  {renderFullBio(data.fullBio)}
                </div>
              )}
            </motion.div>

            {/* Column 3: Greeting, Name, Intro, Strengths */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
              className="order-2 flex h-full flex-col items-start justify-center text-left"
            >
              <div className="flex w-full max-w-md flex-col items-start">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-yellow sm:w-12" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-yellow sm:text-sm">
                    Hi There!
                  </span>
                </div>

                <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
                  I&rsquo;m <span className="text-yellow">{data.name}</span>.
                </h1>

                <p className="mt-5 text-sm font-medium leading-relaxed text-gray-600 sm:mt-6 sm:text-base md:text-lg">
                  {data.intro}
                </p>

                <dl className="mt-5 grid w-full grid-cols-1 gap-2 sm:mt-6 sm:gap-2.5">
                  {strengths.map((item) => {
                    const Icon = item.icon
                    return (
                      <div
                        key={item.title}
                        className="flex items-start gap-3 rounded-xl border-2 border-gray-300 bg-white p-3 text-left sm:p-3.5"
                      >
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow/10 text-yellow">
                          <Icon className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 sm:text-xs">
                            {item.title}
                          </dt>
                          <dd className="mt-0.5 text-xs font-extrabold text-navy sm:text-sm">
                            {item.title === 'Email' ? (
                              <a href={`mailto:${item.value}`} className="hover:underline">
                                {item.value}
                              </a>
                            ) : (
                              item.value
                            )}
                          </dd>
                        </div>
                      </div>
                    )
                  })}
                </dl>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </motion.section>
  )
}

export function LifeInTheMountainsSection({ data }: { data: PersonData }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="bg-white px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-left">
          <h3 className="mb-3 text-xl font-extrabold text-navy sm:text-2xl md:text-3xl lg:text-4xl">
            {data.lifeTitle || 'A Life Lived in the Mountains'}
          </h3>
          <p className="mb-4 text-base font-semibold text-yellow sm:text-lg md:text-xl">
            {data.lifeSubtitle || `${data.name} does not just design transformative experiences — they live them.`}
          </p>
          <p className="font-medium text-base leading-relaxed text-gray-700">
            {data.lifeDescription || `${data.name}'s journey has taken them across the greater Himalaya, seeking out moments that challenge comfort, expand perspective, and create lasting meaning.`}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-12 gap-y-3 md:grid-cols-2">
          <ul className="space-y-3">
            {data.strengthsLeft.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-gray-700 sm:text-base">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow/15 text-yellow">
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            {data.strengthsRight.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-gray-700 sm:text-base">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow/15 text-yellow">
                  <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.section>
  )
}

export function GallerySection({ images }: { images: string[] }) {
  // Layout designed for 5 images:
  //   Row 1: [1 wide, 1 square, 1 square]
  //   Row 2: [1 square, 1 square, 1 wide]  (mirrored)
  const capped = images.slice(0, 5)
  const top = capped.slice(0, 3) // images 0,1,2
  const bottom = capped.slice(2, 5) // images 2,3,4 (overlap the middle image for the "Z" pattern)

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="bg-bg-faded w-full py-[1%]"
    >
      <div
        className="flex w-full flex-col gap-3 sm:gap-4"
        style={{ padding: '1%' }}
      >
        {/* Row 1 — pattern: [1 wide, 1 square, 1 wide] (or 1/2 + 1/4 + 1/4) */}
        <div className="relative grid h-[220px] grid-cols-4 gap-3 sm:h-[280px] sm:gap-4 md:h-[340px] lg:h-[400px]">
          <div className="relative col-span-2 h-full overflow-hidden rounded-xl">
            <Image
              src={top[0]}
              alt="Adventure 1"
              fill
              sizes="(max-width: 768px) 50vw, 40vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          </div>
          <div className="relative h-full overflow-hidden rounded-xl">
            <Image
              src={top[1]}
              alt="Adventure 2"
              fill
              sizes="(max-width: 768px) 25vw, 20vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative h-full overflow-hidden rounded-xl">
            <Image
              src={top[2]}
              alt="Adventure 3"
              fill
              sizes="(max-width: 768px) 25vw, 20vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Row 2 — pattern: [1 square, 1 wide, 1 wide] (or 1/4 + 1/4 + 1/2 — mirrored) */}
        <div className="relative grid h-[220px] grid-cols-4 gap-3 sm:h-[280px] sm:gap-4 md:h-[340px] lg:h-[400px]">
          <div className="relative h-full overflow-hidden rounded-xl">
            <Image
              src={bottom[0]}
              alt="Adventure 4"
              fill
              sizes="(max-width: 768px) 25vw, 20vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative h-full overflow-hidden rounded-xl">
            <Image
              src={bottom[1]}
              alt="Adventure 5"
              fill
              sizes="(max-width: 768px) 25vw, 20vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
          <div className="relative col-span-2 h-full overflow-hidden rounded-xl">
            <Image
              src={bottom[2]}
              alt="Adventure 6"
              fill
              sizes="(max-width: 768px) 50vw, 40vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </motion.section>
  )
}
