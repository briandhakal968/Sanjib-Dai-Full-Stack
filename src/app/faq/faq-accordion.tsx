'use client';

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, Sparkles, MessageCircle } from 'lucide-react';
import type { FAQ } from '@/types/faq';

/** Static FAQs displayed as fallback when the API is unavailable */
const staticFAQs: FAQ[] = [
  {
    id: 'what-is-yakspirit',
    question: 'What is Yakspirit Adventures?',
    answer:
      'Yakspirit Adventures is a Nepal-based travel company offering trekking, peak climbing, mountain biking, and cultural tours across the Himalayas. We design safe, authentic, and unforgettable journeys for travelers from around the world.',
    category: 'General',
    order: 0,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'how-to-book',
    question: 'How do I book a trip on this website?',
    answer:
      'Browse our trekking, peak climbing, and mountain biking pages, select a package, and follow the booking steps. You can also use the "Plan Your Trip" page to request a custom itinerary tailored to your preferences.',
    category: 'General',
    order: 1,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'payment-methods',
    question: 'What payment methods do you accept?',
    answer:
      'We accept bank transfers, major credit/debit cards, and popular Nepali digital wallets such as eSewa and Khalti. Payment details are shared after your booking is confirmed.',
    category: 'Payments',
    order: 2,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'best-time',
    question: 'What is the best time to visit Nepal for trekking?',
    answer:
      'The best seasons for trekking in Nepal are spring (March to May) and autumn (September to November). These months offer stable weather, clear skies, and the best mountain views.',
    category: 'General',
    order: 3,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'difficulty',
    question: 'How difficult are your treks?',
    answer:
      'We offer trips for all fitness levels, from easy cultural tours and short hikes to challenging high-altitude expeditions. Each package page includes the difficulty level, duration, and recommended fitness requirements.',
    category: 'Trekking',
    order: 4,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'included',
    question: 'What is included in your packages?',
    answer:
      'Most packages include accommodation, meals during the trek, licensed guides, porters, permits, and ground transportation. Flights, travel insurance, personal gear, and tips are usually excluded. Check the individual tour page for full details.',
    category: 'Trekking',
    order: 5,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'solo-traveler',
    question: 'Can I join a trek as a solo traveler?',
    answer:
      'Yes, solo travelers are welcome. You can book a private trip or join a group departure when available. Contact us and we will help you find the best option.',
    category: 'General',
    order: 6,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'custom-trip',
    question: 'Can I customize my itinerary?',
    answer:
      'Absolutely. Use our "Plan Your Trip" page to share your travel dates, group size, preferred destinations, and budget. Our team will create a personalized itinerary for you.',
    category: 'General',
    order: 7,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'cancellation',
    question: 'What is your cancellation policy?',
    answer:
      'Cancellations made 30 days or more before departure receive a full refund minus processing fees. Cancellations 15-29 days before receive a 50% refund. Cancellations within 14 days are non-refundable. Please refer to our terms for complete details.',
    category: 'Payments',
    order: 8,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
  {
    id: 'contact',
    question: 'How can I contact your team?',
    answer:
      'You can reach us through the Contact page, email us at info@yakspiritadventures.com, call our office at +977-01-5902850, or message us on WhatsApp. We typically respond within 24 hours.',
    category: 'General',
    order: 9,
    isActive: true,
    createdAt: '',
    updatedAt: '',
  },
];

/** Single brand color palette for all FAQ cards. */
const CARD_PALETTE = {
  ring: 'from-[#d9991a] to-[#b37a12]',
  accent: 'bg-[#d9991a]/10',
  text: 'text-[#d9991a]',
};

/**
 * Generates a FAQPage JSON-LD schema object from an array of FAQs.
 */
function generateFAQPageSchema(faqs: FAQ[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/**
 * Renders a single FAQ item with a colorful gradient ring and animated
 * expand/collapse interaction.
 */
function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: FAQ;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const palette = CARD_PALETTE;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className={`group relative overflow-hidden rounded-2xl bg-white p-[2px] shadow-sm transition-shadow duration-300 hover:shadow-xl ${
        isOpen ? 'shadow-xl' : ''
      }`}
    >
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${palette.ring} ${
          isOpen ? 'opacity-100' : 'opacity-0'
        } transition-opacity duration-500`}
        aria-hidden="true"
      />
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${palette.ring} opacity-30 group-hover:opacity-60 transition-opacity duration-300`}
        aria-hidden="true"
      />
      <div className="relative rounded-2xl bg-white">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${faq.id}`}
          className={`flex w-full ${isOpen ? 'items-start' : 'items-center'} gap-3 sm:gap-4 px-4 sm:px-6 py-4 sm:py-5 text-left transition-colors`}
        >
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${palette.ring} text-white shadow-md`}
          >
            <HelpCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex-1 pr-3">
            <h3 className="text-base font-bold text-navy sm:text-lg">
              {faq.question}
            </h3>
          </div>
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              isOpen
                ? `bg-gradient-to-br ${palette.ring} text-white rotate-180`
                : `${palette.accent} ${palette.text}`
            }`}
          >
            {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </div>
        </button>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={`faq-panel-${faq.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="border-t border-gray-100 px-4 sm:px-6 pb-4 sm:pb-6 pt-2">
                <div className="ml-0 sm:ml-14">
                  {faq.answer.includes('<') ? (
                    <div
                      className="prose prose-sm max-w-none text-gray-700"
                      dangerouslySetInnerHTML={{ __html: faq.answer }}
                    />
                  ) : (
                    <p className="font-medium text-sm leading-relaxed text-gray-700">
                      {faq.answer}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/**
 * Client component that renders the colorful FAQ accordion.
 * Uses server-fetched FAQs with static fallback.
 */
export function FAQAccordion({ initialFAQs }: { initialFAQs: FAQ[] }) {
  const faqs = initialFAQs.length > 0 ? initialFAQs : staticFAQs;
  const [openId, setOpenId] = useState<string | null>(null);

  const schema = useMemo(() => generateFAQPageSchema(faqs), [faqs]);

  const handleToggle = useCallback((id: string) => {
    setOpenId((current) => (current === id ? null : id));
  }, []);

  if (faqs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white/60 px-8 py-16 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 text-white shadow-md">
          <MessageCircle className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-navy">No questions yet</h3>
        <p className="font-medium mt-1 text-sm text-gray-700">
          Check back soon or reach out to us directly.
        </p>
      </div>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <FAQItem
            key={faq.id}
            faq={faq}
            index={index}
            isOpen={openId === faq.id}
            onToggle={() => handleToggle(faq.id)}
          />
        ))}
      </div>

      {/* Decorative footer note inside the list */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-gray-700"
      >
        <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
        <span>
          Didn&apos;t find your answer? Our team responds within 24 hours.
        </span>
      </motion.div>
    </>
  );
}
