/**
 * Seat Sharing Booking Modal Component
 * @module Components/Features/SeatSharing/BookingModal
 * @description Booking confirmation modal for seat sharing. Shows destination, date,
 * passenger count, price breakdown, passenger details form (name, email, phone, nationality),
 * terms acceptance, confirm button, success state with reference code, and error state with retry.
 */

'use client'

import { useState, useCallback, type JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod/v4'
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Copy,

} from 'lucide-react'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Modal } from '@/components/ui/modal'
import { Checkbox } from '@/components/ui/checkbox'
import { formatPrice, formatDate, formatTime, generateReference } from '@/lib/utils'
import type { GroupDeparture } from '@/components/features/seat-sharing/seat-results/seat-results'

// ─── Zod Schema ───────────────────────────────────────────────────────────────

export const bookingPassengerSchema = z.object({
  firstName: z
    .string({ message: 'First name is required' })
    .min(1, { message: 'First name is required' })
    .max(50),
  lastName: z
    .string({ message: 'Last name is required' })
    .min(1, { message: 'Last name is required' })
    .max(50),
  email: z
    .string({ message: 'Email is required' })
    .email({ message: 'Please enter a valid email address' }),
  phone: z
    .string({ message: 'Phone number is required' })
    .regex(/^\+977-?\d{7,10}$/, {
      message: 'Please enter a valid Nepali phone number (e.g., +977-98XXXXXXXX)',
    }),
  nationality: z.string().optional(),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
})

export type BookingPassengerInput = z.infer<typeof bookingPassengerSchema>

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BookingModalProps {
  /** Whether the modal is open */
  open: boolean
  /** Callback when modal open state changes */
  onOpenChange: (open: boolean) => void
  /** The departure being booked */
  departure: GroupDeparture
  /** Number of seats to book */
  seatCount: number
  /** Callback on successful booking */
  onConfirm?: (data: BookingPassengerInput) => Promise<void> | void
  /** Additional class names */
  className?: string
}

// ─── Sub Component: Price Breakdown ────────────────────────────────────────────

function PriceBreakdown({
  pricePerSeat,
  seatCount,
  currency,
}: {
  pricePerSeat: number
  seatCount: number
  currency: string
}): JSX.Element {
  const subtotal = pricePerSeat * seatCount
  const tax = Math.round(subtotal * 0.13)
  const total = subtotal + tax

  const fmt = (amount: number): string => formatPrice(amount, currency)

  return (
    <div className="space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-4">
      <h4 className="text-sm font-semibold text-gray-900">Price Breakdown</h4>
      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>{formatPrice(pricePerSeat, currency)} x {seatCount} {seatCount === 1 ? 'seat' : 'seats'}</span>
          <span>{fmt(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Tax & fees (13%)</span>
          <span>{fmt(tax)}</span>
        </div>
      </div>
      <Separator />
      <div className="flex justify-between text-base font-bold text-gray-900">
        <span>Total</span>
        <span>{fmt(total)}</span>
      </div>
    </div>
  )
}

// ─── Sub Component: Success State ──────────────────────────────────────────────

function BookingSuccess({
  referenceCode,
  onClose,
}: {
  referenceCode: string
  onClose: () => void
}): JSX.Element {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback((): void => {
    navigator.clipboard.writeText(referenceCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [referenceCode])

  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div className="mb-4 rounded-full bg-green-100 p-3">
        <CheckCircle2 className="h-10 w-10 text-green-600" aria-hidden="true" />
      </div>
      <h3 className="mb-1 text-xl font-bold text-gray-900">Booking Confirmed!</h3>
      <p className="font-medium mb-4 text-sm text-gray-500">
        Your seats have been booked successfully.
      </p>

      <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">
        <p className="mb-1 text-xs font-medium text-green-700">Reference Code</p>
        <div className="flex items-center gap-2">
          <code className="rounded-lg bg-white px-3 py-1.5 text-lg font-bold text-green-800 border border-green-200">
            {referenceCode}
          </code>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-lg p-2 text-green-600 hover:bg-green-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            aria-label={copied ? 'Copied' : 'Copy reference code'}
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
        {copied && (
          <p className="font-medium mt-1 text-xs text-green-600" role="status">Copied!</p>
        )}
      </div>

      <p className="font-medium mb-6 text-xs text-gray-400 max-w-sm">
        A confirmation email with your booking details and payment instructions
        has been sent to your email address.
      </p>

      <Button variant="primary" onClick={onClose} aria-label="Close booking confirmation">
        Done
      </Button>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Booking confirmation modal for seat sharing. Walks through departure summary,
 * passenger details form, price breakdown, terms acceptance, and confirmation.
 * Handles success state with reference code and error state with retry.
 *
 * @example
 * <BookingModal
 *   open={isOpen}
 *   onOpenChange={setIsOpen}
 *   departure={selectedDeparture}
 *   seatCount={1}
 *   onConfirm={handleBookingConfirm}
 * />
 */
export function BookingModal({
  open,
  onOpenChange,
  departure,
  seatCount,
  onConfirm,
  className,
}: BookingModalProps): JSX.Element {
  const [step, setStep] = useState<'form' | 'success' | 'error'>('form')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [referenceCode, setReferenceCode] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<BookingPassengerInput>({
    resolver: zodResolver(bookingPassengerSchema),
    defaultValues: {
      acceptTerms: false as unknown as true,
    },
  })

  const handleFormSubmit = useCallback(
    async (data: BookingPassengerInput): Promise<void> => {
      setSubmitError(null)
      setSubmitting(true)
      try {
        await onConfirm?.(data)
        setReferenceCode(generateReference())
        setStep('success')
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : 'Booking failed. Please try again.'
        setSubmitError(message)
        setStep('error')
      } finally {
        setSubmitting(false)
      }
    },
    [onConfirm],
  )

  const handleClose = useCallback((): void => {
    onOpenChange(false)
    setTimeout(() => {
      reset()
      setStep('form')
      setSubmitError(null)
      setReferenceCode('')
    }, 300)
  }, [onOpenChange, reset])

  const handleRetry = useCallback((): void => {
    setStep('form')
    setSubmitError(null)
  }, [])

  return (
    <Modal
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) handleClose()
        else onOpenChange(isOpen)
      }}
      title="Confirm Your Booking"
      size="lg"
      className={cn('', className)}
    >
      {/* Success State */}
      {step === 'success' && (
        <BookingSuccess referenceCode={referenceCode} onClose={handleClose} />
      )}

      {/* Error State */}
      {step === 'error' && (
        <div className="flex flex-col items-center py-6 text-center">
          <div className="mb-4 rounded-full bg-red-100 p-3">
            <AlertCircle className="h-10 w-10 text-red-600" aria-hidden="true" />
          </div>
          <h3 className="mb-1 text-xl font-bold text-gray-900">Booking Failed</h3>
          <p className="font-medium mb-2 text-sm text-gray-500">
            {submitError ?? 'Something went wrong. Please try again.'}
          </p>
          <div className="flex gap-3">
            <Button variant="danger" onClick={handleRetry} aria-label="Retry booking">
              Try Again
            </Button>
            <Button variant="outline" onClick={handleClose} aria-label="Close modal">
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* Form State */}
      {step === 'form' && (
        <form
          onSubmit={handleSubmit(handleFormSubmit)}
          noValidate
          className="space-y-5"
        >
          {/* Departure Summary */}
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
            <h4 className="mb-2 text-sm font-semibold text-gray-900">Trip Summary</h4>
            <div className="space-y-1.5 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-500" aria-hidden="true" />
                <span className="font-medium text-gray-900">{departure.destination}</span>
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatDate(departure.date, 'short')}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {formatTime(departure.departureTime)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  {seatCount} {seatCount === 1 ? 'seat' : 'seats'}
                </span>
              </div>
            </div>
          </div>

          {/* Passenger Details */}
          <fieldset className="space-y-4">
            <legend className="text-sm font-semibold text-gray-900">
              Passenger Details
            </legend>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="firstName" className="text-sm font-medium text-gray-700">
                  First Name <span className="text-red-500">*</span>
                </label>
                <Input
                  id="firstName"
                  placeholder="John"
                  error={errors.firstName?.message}
                  aria-label="First name"
                  {...register('firstName')}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="lastName" className="text-sm font-medium text-gray-700">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  error={errors.lastName?.message}
                  aria-label="Last name"
                  {...register('lastName')}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                error={errors.email?.message}
                aria-label="Email address"
                {...register('email')}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="phone" className="text-sm font-medium text-gray-700">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <Input
                id="phone"
                type="tel"
                placeholder="+977-98XXXXXXXX"
                error={errors.phone?.message}
                aria-label="Phone number"
                {...register('phone')}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="nationality" className="text-sm font-medium text-gray-700">
                Nationality
              </label>
              <Input
                id="nationality"
                placeholder="e.g., Nepali"
                error={errors.nationality?.message}
                aria-label="Nationality"
                {...register('nationality')}
              />
            </div>
          </fieldset>

          <Separator />

          {/* Price Breakdown */}
          <PriceBreakdown
            pricePerSeat={departure.pricePerSeat.amount}
            seatCount={seatCount}
            currency={departure.pricePerSeat.currency}
          />

          {/* Terms Acceptance */}
          <div className="space-y-1">
            <Checkbox
              id="accept-terms"
              checked={false}
              onCheckedChange={(checked) =>
                setValue('acceptTerms', checked === true as unknown as true, { shouldValidate: true })
              }
              label="I accept the terms and conditions, cancellation policy, and privacy policy"
              required
              error={errors.acceptTerms?.message}
            />
          </div>

          {/* Error Message */}
          {submitError && (
            <div
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              role="alert"
            >
              {submitError}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={handleClose}
              disabled={submitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="flex-1"
              loading={submitting}
              disabled={submitting}
              aria-label="Confirm booking"
            >
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}

BookingModal.displayName = 'BookingModal'
