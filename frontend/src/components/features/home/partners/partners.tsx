/**
 * Partners — Partner airlines and company logo grid with auto-scroll.
 * @module Features/Home/Partners
 * @description Displays partner logos in a horizontally scrolling track.
 * Auto-scrolls with pause on hover. Logos render in grayscale by default
 * and transition to full color on hover.
 */

'use client'

import { useRef, type JSX } from 'react'
import { motion } from 'framer-motion'

interface Partner {
  /** Partner name */
  name: string
  /** Logo URL */
  logo: string
}

const partners: Partner[] = [
  { name: 'Buddha Air', logo: '' },
  { name: 'Yeti Airlines', logo: '' },
  { name: 'Simrik Air', logo: '' },
  { name: 'Air Dynasty', logo: '' },
  { name: 'Manang Air', logo: '' },
  { name: 'Summit Air', logo: '' },
  { name: 'Nepal Airlines', logo: '' },
  { name: 'Shree Airlines', logo: '' },
  { name: 'Tara Air', logo: '' },
  { name: 'Sita Air', logo: '' },
]

// Double the array for seamless infinite scroll
const duplicatedPartners = [...partners, ...partners]

/**
 * Partner logos section with an auto-scrolling horizontal track.
 * Grayscale logos turn full color on hover. The scroll pauses when
 * the user hovers over the track.
 */
export function Partners(): JSX.Element {
  const trackRef = useRef<HTMLDivElement>(null)

  return (
    <section className="border-y border-gray-100 bg-gray-50 px-4 py-14">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-gray-400">
            Trusted Partners
          </span>
        </motion.div>

        {/* Scrolling track */}
        <div
          ref={trackRef}
          className="group relative overflow-hidden"
        >
          <motion.div
            className="flex gap-16 items-center"
            animate={{
              x: ['0%', '-50%'],
            }}
            transition={{
              x: {
                duration: 30,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
            style={{ width: `${duplicatedPartners.length * 160}px` }}
            whileHover={{ transition: { duration: 60 } }}
          >
            {duplicatedPartners.map((partner, i) => (
              <div
                key={`${partner.name}-${i}`}
                className="flex h-16 w-32 shrink-0 items-center justify-center grayscale transition-all duration-300 hover:grayscale-0"
                title={partner.name}
              >
                {partner.logo ? (
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                ) : (
                  <span className="text-sm font-semibold tracking-wider text-gray-400 transition-colors hover:text-navy-600">
                    {partner.name}
                  </span>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
