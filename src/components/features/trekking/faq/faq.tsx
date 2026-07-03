/**
 * Trekking FAQ Component
 * @module Components/Features/Helis/FAQ
 * @description Tour-specific FAQ section with accordion display.
 */

'use client'

import { useState, type JSX } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Card } from '@/components/ui/card'
import { ErrorState } from '@/components/ui/error-state'
import type { FAQ } from '@/types/trek'

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FAQAccordionProps {
  /** Array of FAQ entries */
  faqs: FAQ[]
  /** Additional class names */
  className?: string
}

export interface FAQSkeletonProps {
  /** Number of skeleton items */
  items?: number
  /** Additional class names */
  className?: string
}

export interface FAQErrorProps {
  /** Error message */
  message?: string
  /** Retry callback */
  onRetry?: () => void
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState(): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <HelpCircle className="mb-2 h-8 w-8 text-gray-300" aria-hidden="true" />
      <p className="font-medium text-base text-gray-500">
        No FAQs available for this tour.
      </p>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Tour-specific FAQ section with accordion items.
 *
 * @example
 * <FAQAccordion faqs={tour.faqs} />
 */
export function FAQAccordion({
  faqs,
  className,
}: FAQAccordionProps): JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className={className}>
      <h2 className="mb-6 text-xl font-bold text-navy md:text-2xl">
        Top 5 Frequently Asked Questions
      </h2>

      <div className="mt-6 overflow-hidden rounded-lg bg-white">
        {faqs.length === 0 ? (
          <EmptyState />
        ) : (
          faqs.slice(0, 5).map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx} className="border-b border-gray-400 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between bg-white p-4 text-left transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text"
                >
                  <span className="text-sm font-semibold text-gray-900 sm:text-base">
                    {faq.question}
                  </span>
                  <div className="flex items-center gap-2 text-sm font-medium text-navy">
                    <span className="hidden sm:inline">{isOpen ? 'Collapse' : 'Expand'}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </div>
                </button>
                {isOpen && (
                  <div className="border-t border-gray-400 bg-white p-4">
                    <div
                      className="[&_p]:font-medium [&_p]:leading-relaxed [&_p]:text-gray-600 [&_p]:mb-2 last:[&_p]:mb-0"
                      dangerouslySetInnerHTML={{ __html: faq.answer }}
                    />
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

FAQAccordion.displayName = 'FAQAccordion'

// ─── Skeleton ─────────────────────────────────────────────────────────────────

/**
 * Skeleton loader for FAQAccordion while data is loading.
 *
 * @example
 * <FAQAccordionSkeleton items={5} />
 */
export function FAQAccordionSkeleton({
  className,
}: FAQSkeletonProps): JSX.Element {
  return (
    <div className={cn('flex items-center justify-center py-12', className)} aria-hidden="true">
      <span className="text-sm font-medium text-gray-500">Loading...</span>
    </div>
  )
}

FAQAccordionSkeleton.displayName = 'FAQAccordionSkeleton'

// ─── Error State ──────────────────────────────────────────────────────────────

/**
 * Error state for FAQAccordion component.
 *
 * @example
 * <FAQAccordionError message="Failed to load FAQs" onRetry={() => refetch()} />
 */
export function FAQAccordionError({
  message,
  onRetry,
}: FAQErrorProps): JSX.Element {
  return (
    <Card variant="default" padding="lg">
      <ErrorState
        message={message ?? 'Failed to load FAQs'}
        retry={onRetry ? { label: 'Retry', onClick: onRetry } : undefined}
      />
    </Card>
  )
}

FAQAccordionError.displayName = 'FAQAccordionError'
