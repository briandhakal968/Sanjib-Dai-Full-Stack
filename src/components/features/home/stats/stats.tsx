'use client'

import { motion } from 'framer-motion'
import { Users, Mountain, Award, Map } from 'lucide-react'

export interface StatItem {
  label: string
  value: string
  icon?: 'users' | 'mountain' | 'award' | 'map'
}

const ICONS: Record<NonNullable<StatItem['icon']>, typeof Award> = {
  users: Users,
  mountain: Mountain,
  award: Award,
  map: Map,
};

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

export interface StatsProps {
  stats?: StatItem[];
}

const defaultStats: Array<{ id: string; label: string; value: string; iconKey: NonNullable<StatItem['icon']> }> = [
  { id: 'years', label: 'Years of Expertise', value: '19+', iconKey: 'award' },
  { id: 'summits', label: 'Successful Summits', value: '1600+', iconKey: 'mountain' },
  { id: 'tours', label: 'Tours and Trips', value: '30+', iconKey: 'map' },
  { id: 'clients', label: 'Client Served', value: '18000+', iconKey: 'users' },
];

export function Stats({ stats }: StatsProps = {}) {
  const items = stats && stats.length > 0
    ? stats.map((s, i) => ({
        id: `stat-${i}`,
        label: s.label,
        value: s.value,
        iconKey: s.icon ?? (['award', 'mountain', 'map', 'users'][i % 4] as NonNullable<StatItem['icon']>),
      }))
    : defaultStats;

  return (
    <section className="bg-bg-faded px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map((stat, i) => {
            const Icon = ICONS[stat.iconKey];
            return (
              <motion.div
                key={stat.id}
                className="flex flex-col items-center rounded-xl bg-white px-4 py-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: easeOut }}
              >
                <Icon className="mb-3 h-8 w-8 text-yellow" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-3xl font-bold text-navy">{stat.value}</span>
                <span className="mt-1 text-sm text-navy">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
