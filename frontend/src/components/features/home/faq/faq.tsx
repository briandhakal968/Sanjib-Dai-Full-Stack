/**
 * FAQ Section — Accordion-style frequently asked questions.
 * @module Features/Home/FAQ
 * @description Common questions about Trekkings, booking, and safety
 * presented in an expandable accordion. Links through to a full FAQ page.
 */

'use client'

import { type JSX } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Accordion, AccordionItem } from '@/components/ui/accordion/accordion'
import { Button } from '@/components/ui/button/button'

const faqItems = [
  {
    value: 'booking',
    trigger: 'How do I book a Trekking?',
    children:
      'You can book directly through our website using the search widget on the homepage, or contact our 24/7 support team via phone or email. We recommend booking at least 48 hours in advance, especially during peak tourist seasons (March-May and September-November).',
  },
  {
    value: 'safety',
    trigger: 'Is helicopter travel safe in Nepal?',
    children:
      'Absolutely. Safety is our top priority. Our fleet undergoes rigorous daily maintenance checks, and all our pilots hold international certifications with extensive Himalayan flying experience. We strictly adhere to CAAN (Civil Aviation Authority of Nepal) regulations and international safety standards.',
  },
  {
    value: 'weight',
    trigger: 'Is there a weight limit for passengers?',
    children:
      'Yes, for safety and balance purposes, there is a maximum weight limit per passenger of 115 kg (253 lbs). Passengers exceeding this limit may require an additional seat. Please inform us of any weight concerns during booking so we can make appropriate arrangements.',
  },
  {
    value: 'weather',
    trigger: 'What happens if weather conditions are poor?',
    children:
      'Your safety comes first. If weather conditions are unfavorable, we will reschedule your tour at no extra cost, or provide a full refund if rescheduling is not possible. Our experienced pilots continuously monitor weather patterns and make informed decisions.',
  },
  {
    value: 'cancellation',
    trigger: 'What is your cancellation policy?',
    children:
      'Cancellations made 72+ hours before departure receive a full refund. Cancellations between 24-72 hours receive a 50% refund. Cancellations within 24 hours are non-refundable. Weather-related cancellations are fully refundable or can be rescheduled.',
  },
  {
    value: 'children',
    trigger: 'Can children take Trekkings?',
    children:
      'Yes, children of all ages are welcome. Infants under 2 years fly free (sitting on a parent\'s lap). Children aged 2-12 receive a 25% discount on the standard fare. All children must be accompanied by an adult.',
  },
  {
    value: 'luggage',
    trigger: 'What should I bring on a Trekking?',
    children:
      'We recommend dressing in layers as temperatures vary with altitude. Bring a light jacket, sunglasses, sunscreen, and a camera. Heavy luggage is not permitted due to weight restrictions — a small daypack is sufficient for most tours.',
  },
]

/**
 * FAQ section using the Accordion UI component. Each item expands/collapses
 * independently. A "More FAQs" link directs users to the full FAQ page.
 */
export function FAQ(): JSX.Element {
  return (
    <section className="bg-gray-50 px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
        {/* Section header */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="mb-3 inline-block text-xs font-semibold tracking-widest uppercase text-gold-500">
            Got Questions?
          </span>
          <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-500">
            Everything you need to know about our Trekkings and services.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Accordion
            type="multiple"
            variant="default"
            collapsible
          >
            {faqItems.map((item) => (
              <AccordionItem key={item.value} item={item} />
            ))}
          </Accordion>
        </motion.div>

        {/* More FAQs link */}
        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button
            variant="ghost"
            size="lg"
            className="text-navy-700 hover:text-navy-500"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            More FAQs
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
