/**
 * Core Strengths — alternate core strength section for the homepage.
 * @module Features/Home/CoreStrengths
 * @description Centered "Our Core Strength" heading with four icon cards
 * in a single row. Each card has a centered icon circle, smile-arc, and
 * vertical line above a white content card with left-aligned title,
 * divider, and bulleted description. Includes scroll-triggered stagger
 * animation and hover lift on each card.
 */

'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { Award, Handshake, Leaf, Sparkles } from 'lucide-react'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const strengths = [
  {
    icon: Award,
    title: '19+ Years of Experience',
    points: [
      'Nearly two decades of adventure travel expertise.',
      'Experienced in trekking, mountain biking, peak climbing, and cultural trips.',
      'Helping travellers enjoy safe and meaningful experiences.',
    ],
  },
  {
    icon: Handshake,
    title: 'Trusted Local Partner',
    points: [
      'Reliable partner for private travellers, groups, and international agencies.',
      'Strong network of experienced local guides and support teams.',
      'Professional planning with personalised service from start to finish.',
    ],
  },
  {
    icon: Leaf,
    title: 'Eco-Conscious Operations',
    points: [
      'Promote responsible and sustainable tourism.',
      'Support local communities and businesses.',
      'Follow Leave No Trace principles to help protect the Himalayas.',
    ],
  },
  {
    icon: Sparkles,
    title: 'Tailor-Made Adventures',
    points: [
      'Customized itineraries to match your interests and pace.',
      'Suitable for families, beginners, and experienced adventurers.',
      'Flexible travel experiences designed around your goals and schedule.',
    ],
  },
] as const

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
} as const

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
} as const

const iconVariants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
} as const

/**
 * Thin curved smile-arc sitting just below the icon.
 */
function IconArc(): JSX.Element {
  return (
    <svg
      viewBox="0 0 120 32"
      className="-mt-5 h-10 w-40"
      aria-hidden="true"
    >
      <path
        d="M 4 4 Q 60 58 116 4"
        fill="none"
        stroke="#e0b20b"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  )
}

/**
 * "Our Core Strength" — centered heading with a row of 4 animated icon cards.
 */
export function CoreStrengths(): JSX.Element {
  return (
    <section className="bg-bg-faded px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mb-12 text-center sm:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: easeOut }}
        >
          <h2 className="text-3xl font-extrabold text-navy capitalize sm:text-4xl">
            Our Core Strength
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-medium leading-relaxed text-text">
            Four pillars that power every adventure with Yakspirit.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {strengths.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="flex flex-col items-center transition-shadow duration-300 hover:shadow-md"
              >
                <motion.div
                  variants={iconVariants}
                  className="flex h-24 w-24 items-center justify-center rounded-full border-[4px] border-yellow bg-white shadow-sm transition-transform duration-300 hover:scale-105 hover:rotate-3 sm:h-32 sm:w-32"
                >
                  <Icon
                    className="h-9 w-9 text-black sm:h-11 sm:w-11"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </motion.div>

                <motion.div variants={iconVariants}>
                  <IconArc />
                </motion.div>

                <div className="mt-3 h-8 w-px bg-navy/80" />

                <div className="mt-4 w-full rounded-2xl border border-gray-100 bg-white p-4 text-left sm:p-6">
                  <h3 className="text-base font-extrabold text-navy">
                    {item.title}
                  </h3>

                  <span
                    aria-hidden="true"
                    className="mt-3 block h-px w-12 bg-navy/50"
                  />

                  <ul className="mt-4 space-y-1.5 text-[13px] font-medium leading-relaxed text-text">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-text" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
