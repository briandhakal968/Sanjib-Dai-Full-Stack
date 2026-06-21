/**
 * --------------------------------------------------------------------------
 * File Name: faq-accordion.tsx
 * Description: Client-side FAQ accordion for the Yakspirit Adventures FAQ page.
 *              Fetches FAQs from the API with a static fallback.
 * Project: Yakspirit Adventures - Nepal Travel Platform
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { Accordion, AccordionItem } from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { faqService } from '@/services/endpoints/faq';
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
      'You can browse our trekking, peak climbing, and mountain biking pages, select a package, and follow the booking steps. You can also use the "Plan Your Trip" button to request a custom itinerary tailored to your preferences.',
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
      'Cancellations made 30 days or more before departure receive a full refund minus processing fees. Cancellations 15–29 days before receive a 50% refund. Cancellations within 14 days are non-refundable. Please refer to our terms for complete details.',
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
 * Client component that renders the FAQ accordion.
 * Fetches FAQs from the API with static fallback.
 * Injects matching FAQPage JSON-LD structured data.
 */
export function FAQAccordion() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadFAQs(): Promise<void> {
      try {
        const response = await faqService.getFAQs();
        if (!cancelled && response.data?.faqs?.length > 0) {
          setFaqs(response.data.faqs.filter((f) => f.isActive).sort((a, b) => a.order - b.order));
        } else {
          setFaqs(staticFAQs);
        }
      } catch {
        if (!cancelled) {
          setFaqs(staticFAQs);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadFAQs();

    return () => {
      cancelled = true;
    };
  }, []);

  const schema = useMemo(() => generateFAQPageSchema(faqs), [faqs]);

  const FAQAnswer = useCallback(({ answer }: { answer: string }) => {
    if (answer.includes('<')) {
      return (
        <div
          className="prose prose-sm max-w-none text-gray-600"
          dangerouslySetInnerHTML={{ __html: answer }}
        />
      );
    }
    return <div className="prose prose-sm max-w-none text-gray-600">{answer}</div>;
  }, []);

  const accordionItems = useMemo(
    () =>
      faqs.map((faq) => ({
        value: faq.id,
        trigger: faq.question,
        children: <FAQAnswer answer={faq.answer} />,
      })),
    [faqs, FAQAnswer]
  );

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-14 w-full rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Accordion type="single" collapsible variant="default">
        {accordionItems.map((item) => (
          <AccordionItem key={item.value} item={item} />
        ))}
      </Accordion>
    </>
  );
}
