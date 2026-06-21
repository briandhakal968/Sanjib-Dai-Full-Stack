/**
 * Why Choose Us — Trust-building section redesigned for Yakspirit Adventures.
 * @module Features/Home/WhyChooseUs
 * @description Modern two-part layout with a Himalayan background image,
 * transparent feature cards, and animated stats counters.
 */

'use client'

import { useRef, useState, useEffect, type JSX } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Shield,
  Award,
  MapPin,
  Headphones,
  Users,
  Globe,
  HeartHandshake,
  Clock,
} from 'lucide-react'
import { placeholderImages } from '@/config/demo-images'

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const features = [
  {
    icon: Shield,
    title: 'Safety First',
    description:
      'Every trek is led by certified guides with wilderness first-aid training. We monitor weather, altitude, and trail conditions in real time.',
  },
  {
    icon: Award,
    title: 'Local Expertise',
    description:
      'Our team is born and raised in the Himalayas. We know every trail, teahouse, and hidden viewpoint like the back of our hand.',
  },
  {
    icon: MapPin,
    title: 'Authentic Routes',
    description:
      'We design itineraries that go beyond the tourist paths, connecting you with remote villages, ancient monasteries, and untouched landscapes.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description:
      'From your first inquiry to the final descent, our operations team is on-call around the clock to handle logistics, changes, or emergencies.',
  },
]

const stats = [
  { icon: Users, value: 15000, suffix: '+', label: 'Happy Trekkers' },
  { icon: Globe, value: 50, suffix: '+', label: 'Trekking Routes' },
  { icon: HeartHandshake, value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { icon: Clock, value: 15, suffix: '+', label: 'Years Experience' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easeOut },
  },
}

interface CounterProps {
  end: number
  suffix?: string
  duration?: number
}

function AnimatedCounter({ end, suffix = '', duration = 2 }: CounterProps): JSX.Element {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!isInView) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * end))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [isInView, end, duration])

  return (
    <span ref={ref}>
      {value}{suffix}
    </span>
  )
}

/**
 * Redesigned "Why Choose Us" section with a Himalayan background image,
 * transparent feature cards, and animated stats banner.
 */
export function WhyChooseUs(): JSX.Element {
  return (
    <section className="relative overflow-hidden px-4 pt-24 pb-12 sm:px-6 sm:pt-32 sm:pb-16 lg:px-8">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${placeholderImages.tour})` }}
      />
      {/* Dark navy overlay */}
      <div className="absolute inset-0 bg-navy-900/85" />
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-gold-400">
            Why Trek With Us
          </span>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
            The Yakspirit{' '}
            <span className="text-gold-400">Difference</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-300">
            We do not just sell treks. We craft life-changing Himalayan experiences
            rooted in safety, local knowledge, and genuine care.
          </p>
        </motion.div>

        {/* Feature Cards — Transparent */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                className="group rounded-2xl border border-white/15 bg-navy-900/25 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/40 hover:bg-navy-900/40"
                variants={cardVariants}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-gold-500 text-navy-900 shadow-md transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-extrabold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Stats Banner — Transparent */}
        <motion.div
          className="mt-16 rounded-2xl border border-white/10 bg-navy-900/25 px-6 py-12 backdrop-blur-sm sm:px-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/20 text-gold-400">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-3xl font-extrabold text-white sm:text-4xl">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="mt-1 text-sm font-medium text-gray-300">
                    {stat.label}
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>

        {/* Trust Badge */}
        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {[
            'Nepal Tourism Board Registered',
            'TAAN Member',
            'Leave No Trace Partner',
          ].map((badge) => (
            <span
              key={badge}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-gray-300 backdrop-blur-sm"
            >
              <Award className="h-3.5 w-3.5 text-gold-400" />
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
