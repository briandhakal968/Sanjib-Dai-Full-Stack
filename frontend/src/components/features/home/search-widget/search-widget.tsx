/**
 * Search Widget — Tabbed search interface for the hero section.
 * @module Features/Home/SearchWidget
 * @description Displays a tab for Trekkings
 * each with context-relevant search fields. Glass morphism background with
 * responsive stacking on mobile.
 */

'use client'

import { useState, type JSX } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Calendar, MapPin, Helicopter } from 'lucide-react'
import { Button } from '@/components/ui/button/button'
import { Input } from '@/components/ui/input/input'
import { Select } from '@/components/ui/select/select'
import { Tabs, TabsList, TabsContent } from '@/components/ui/tabs/tabs'

const destinations = [
  { value: 'everest', label: 'Everest Base Camp' },
  { value: 'annapurna', label: 'Annapurna Sanctuary' },
  { value: 'langtang', label: 'Langtang Valley' },
  { value: 'muktinath', label: 'Muktinath Temple' },
  { value: 'pokhara', label: 'Pokhara Valley' },
  { value: 'lumbini', label: 'Lumbini' },
] as const

const passengerOptions = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1} ${i === 0 ? 'Passenger' : 'Passengers'}`,
}))

const tabConfig = [
  { value: 'helicopter', label: 'Trekking', icon: Helicopter },
] as const

type TabValue = (typeof tabConfig)[number]['value']

interface SearchFieldProps {
  label: string
  placeholder?: string
  icon: JSX.Element
  type?: 'select' | 'date' | 'text'
  options?: readonly { value: string; label: string }[]
}

/**
 * Tabbed search interface with glass morphism styling.
 * Each tab reveals form fields applicable to that service type.
 * Responsive layout stacks fields vertically on smaller screens.
 */
export function SearchWidget(): JSX.Element {
  const [activeTab, setActiveTab] = useState<TabValue>('helicopter')

  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
      <Tabs
        variant="pills"
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as TabValue)}
      >
        <TabsList
          tabs={tabConfig.map((t) => ({
            value: t.value,
            label: t.label,
            icon: <t.icon className="h-4 w-4" />,
          }))}
          variant="pills"
          className="mb-4 bg-white/10"
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <TabsContent
              items={[
                {
                  value: 'helicopter',
                  children: <HelicopterFields />,
                },
              ]}
            />
          </motion.div>
        </AnimatePresence>
      </Tabs>
    </div>
  )
}

function HelicopterFields(): JSX.Element {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Select
        label="Destination"
        placeholder="Select destination"
        options={[...destinations]}
        searchable
      />
      <Input
        label="Date"
        type="date"
        placeholder="Select date"
        leftIcon={<Calendar className="h-4 w-4" />}
      />
      <Select
        label="Passengers"
        placeholder="Number of passengers"
        options={[...passengerOptions]}
      />
      <div className="sm:col-span-3">
        <SearchButton />
      </div>
    </div>
  )
}

function SearchButton(): JSX.Element {
  return (
    <Button
      variant="primary"
      size="lg"
      className="mt-2 w-full bg-gold-500 text-navy-900 hover:bg-gold-400 font-semibold"
      leftIcon={<Search className="h-5 w-5" />}
    >
      Search
    </Button>
  )
}
