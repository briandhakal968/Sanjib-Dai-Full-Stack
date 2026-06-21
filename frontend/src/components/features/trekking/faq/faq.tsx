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
      <p className="text-base text-gray-500">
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
      <h2 className="mb-6 border-b border-gray-300 pb-2 text-2xl font-bold text-navy-900">
        Frequently Asked Questions
      </h2>

      <div className="mt-6 space-y-4">
        {faqs.length === 0 ? (
          <EmptyState />
        ) : (
          faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={cn(
                    'flex w-full items-center justify-between rounded-lg border border-gray-200 bg-navy-50 p-4 text-left transition-colors hover:bg-navy-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500',
                    isOpen && 'rounded-b-none border-b-0',
                  )}
                >
                  <span className="text-base font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <div className="flex items-center gap-2 text-sm font-medium text-navy-700">
                    <span>{isOpen ? 'Collapse' : 'Expand'}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform',
                        isOpen && 'rotate-180',
                      )}
                    />
                  </div>
                </button>
                {isOpen && (
                  <div className="rounded-b-lg border border-gray-200 border-t-0 bg-white p-4">
                    <p className="leading-relaxed text-gray-600">
                      {faq.answer}
                    </p>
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
