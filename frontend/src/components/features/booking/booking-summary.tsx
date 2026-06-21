/**
 * Booking summary & confirmation component for Yakspirit Adventures platform
 * @module Components/Features/Booking/BookingSummary
 * @description Displays a full summary of all booking details before submission.
 * Organized sections per step with edit buttons, total estimated price,
 * terms agreement checkbox, and a submit button with loading state.
 * 'use client'
 */

'use client';

import { useState, useCallback, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { formatPrice, formatDate, formatTime } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Checkbox } from '@/components/ui/checkbox';
import type { BookingFormValues } from './booking-form';
import {
  Pencil,
  Helicopter,
  MapPin,
  Calendar,
  Clock,
  Users,
  Wallet,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

/** Section definition for the summary layout */
interface SummarySection {
  id: string;
  title: string;
  icon: ReactNode;
  fields: { label: string; value: string }[];
  onEdit: () => void;
}

/** Component props */
export interface BookingSummaryProps {
  /** Form values from the booking wizard */
  values: BookingFormValues;
  /** Callback when editing a specific step */
  onEditStep: (step: number) => void;
  /** Callback on final submission */
  onSubmit?: () => void | Promise<void>;
  /** Whether submission is in progress */
  isSubmitting?: boolean;
  /** Submission error message */
  submitError?: string | null;
  /** Estimated total price label */
  estimatedPrice?: string;
  /** Additional class names */
  className?: string;
}

// ─── Transport labels ────────────────────────────────────────────────────────

const TRANSPORT_LABELS: Record<string, string> = {
  helicopter_tour: 'Trekking',
  seat_sharing: 'Seat Sharing',
};

const TRANSPORT_ICONS: Record<string, typeof Helicopter> = {
  helicopter_tour: Helicopter,
  seat_sharing: Helicopter,
};

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Booking summary component that displays all collected booking information
 * organized by step sections. Each section has an edit button, and the bottom
 * shows estimated pricing, terms agreement, and the submit action.
 */
export function BookingSummary({
  values,
  onEditStep,
  onSubmit,
  isSubmitting = false,
  submitError = null,
  estimatedPrice,
  className,
}: BookingSummaryProps) {
  const [termsAccepted, setTermsAccepted] = useState(false);

  const handleSubmit = useCallback(async () => {
    if (!termsAccepted) return;
    await onSubmit?.();
  }, [termsAccepted, onSubmit]);

  const TransportIcon = TRANSPORT_ICONS[values.transportType] || Helicopter;

  const sections: SummarySection[] = [
    {
      id: 'transport',
      title: 'Transportation Type',
      icon: <TransportIcon className="h-5 w-5 text-blue-600" aria-hidden="true" />,
      fields: [
        {
          label: 'Type',
          value: TRANSPORT_LABELS[values.transportType] || values.transportType,
        },
      ],
      onEdit: () => onEditStep(0),
    },
    {
      id: 'location',
      title: 'Pickup & Destination',
      icon: <MapPin className="h-5 w-5 text-blue-600" aria-hidden="true" />,
      fields: [
        { label: 'Pickup Location', value: values.pickupLocation },
        { label: 'Destination', value: values.destination },
      ],
      onEdit: () => onEditStep(1),
    },
    {
      id: 'datetime',
      title: 'Date & Time',
      icon: <Calendar className="h-5 w-5 text-blue-600" aria-hidden="true" />,
      fields: [
        { label: 'Date', value: values.date ? formatDate(values.date) : '—' },
        { label: 'Time', value: values.time ? formatTime(values.time) : '—' },
      ],
      onEdit: () => onEditStep(2),
    },
    {
      id: 'group',
      title: 'Group & Budget',
      icon: <Users className="h-5 w-5 text-blue-600" aria-hidden="true" />,
      fields: [
        { label: 'Passengers', value: String(values.groupSize) },
        {
          label: 'Budget Range',
          value: `${formatPrice(values.minBudget)} — ${formatPrice(values.maxBudget)}`,
        },
      ],
      onEdit: () => onEditStep(3),
    },
    {
      id: 'contact',
      title: 'Contact Information',
      icon: <Wallet className="h-5 w-5 text-blue-600" aria-hidden="true" />,
      fields: [
        { label: 'Name', value: `${values.firstName} ${values.lastName}`.trim() || '—' },
        { label: 'Email', value: values.email || '—' },
        { label: 'Phone', value: values.phone || '—' },
      ],
      onEdit: () => onEditStep(4),
    },
  ];

  return (
    <Card className={cn('w-full max-w-3xl mx-auto', className)} variant="elevated" padding="lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
            <CheckCircle2 className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <CardTitle>Review Your Booking</CardTitle>
            <CardDescription>
              Please review all details before submitting your booking request.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="mt-2 space-y-6">
        {/* ── Special Requirements Banner ──────────────────────────── */}
        {values.specialRequirements.trim() && (
          <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
            <p className="font-medium">Special Requirements</p>
            <p className="mt-1 text-blue-700">{values.specialRequirements}</p>
          </div>
        )}

        {/* ── Sections ─────────────────────────────────────────────── */}
        {sections.map((section) => (
          <div key={section.id}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5">{section.icon}</div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">{section.title}</h4>
                  <dl className="mt-1 space-y-1">
                    {section.fields.map((field) => (
                      <div key={field.label} className="flex gap-2 text-sm">
                        <dt className="min-w-[7rem] text-gray-500">{field.label}:</dt>
                        <dd className="text-gray-900">{field.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={section.onEdit}
                leftIcon={<Pencil className="h-3.5 w-3.5" />}
                aria-label={`Edit ${section.title}`}
              >
                Edit
              </Button>
            </div>
          </div>
        ))}

        <Separator />

        {/* ── Estimated Price ──────────────────────────────────────── */}
        <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
          <div>
            <p className="text-sm font-medium text-gray-700">Estimated Total</p>
            <p className="text-xs text-gray-500">
              Final price may vary based on availability and exact requirements.
            </p>
          </div>
          <p className="text-xl font-bold text-gray-900">
            {estimatedPrice ?? 'Price on request'}
          </p>
        </div>

        {/* ── Error ────────────────────────────────────────────────── */}
        {submitError && (
          <div
            className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            role="alert"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
        )}

        {/* ── Terms Checkbox ───────────────────────────────────────── */}
        <Checkbox
          id="terms"
          checked={termsAccepted}
          onCheckedChange={(checked: boolean | 'indeterminate') =>
            setTermsAccepted(checked === true)
          }
          label="I agree to the terms and conditions, cancellation policy, and privacy policy."
          required
        />

        {/* ── Submit Button ────────────────────────────────────────── */}
        <Button
          type="button"
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleSubmit}
          disabled={!termsAccepted}
          loading={isSubmitting}
        >
          {isSubmitting ? 'Submitting Booking...' : 'Confirm & Submit Booking'}
        </Button>
      </CardContent>
    </Card>
  );
}
