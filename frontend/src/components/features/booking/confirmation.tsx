/**
 * Booking confirmation display component for Yakspirit Adventures platform
 * @module Components/Features/Booking/Confirmation
 * @description Shows a success animation with booking reference number, full booking
 * details summary, next-step instructions, and action buttons to view bookings,
 * download receipt, and share confirmation.
 * 'use client'
 */

'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { formatPrice, formatDate, formatTime } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { Booking } from '@/types/booking';
import {
  CheckCircle2,
  Helicopter,
  MapPin,
  Calendar,
  Clock,
  Users,
  Wallet,
  Eye,
  Download,
  Share2,
  Mail,
  Phone,
  User,
  ArrowRight,
  Check,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

/** Component props */
export interface ConfirmationProps {
  /** The confirmed booking record */
  booking: Booking;
  /** Unique alphanumeric reference code */
  referenceCode: string;
  /** Post-booking instructions for the customer */
  instructions?: string[];
  /** Callback to navigate to bookings list */
  onViewBookings?: () => void;
  /** Callback to download receipt */
  onDownloadReceipt?: () => void | Promise<void>;
  /** Callback to share the confirmation */
  onShare?: () => void;
  /** Additional class names */
  className?: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const TRANSPORT_LABELS: Record<string, string> = {
  helicopter_tour: 'Trekking',
  seat_sharing: 'Seat Sharing',
  custom: 'Custom Booking',
};

const TRANSPORT_ICONS: Record<string, typeof Helicopter> = {
  helicopter_tour: Helicopter,
  seat_sharing: Helicopter,
  custom: Helicopter,
};

const DEFAULT_INSTRUCTIONS: string[] = [
  'You will receive a confirmation email with your booking details within 15 minutes.',
  'Our team will contact you at the provided phone number within 24 hours to confirm availability.',
  'Payment can be made via bank transfer, eSewa, Khalti, or card. We will send payment instructions.',
  'Please carry a valid government-issued photo ID on the day of travel.',
  'Cancellations made 48 hours before departure are fully refundable.',
];

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Booking confirmation component that displays after a successful booking submission.
 * Includes a success animation (animated checkmark), reference code, booking details,
 * next-step instructions, and action buttons for viewing bookings, downloading receipt,
 * and sharing the confirmation.
 */
export function Confirmation({
  booking,
  referenceCode,
  instructions = DEFAULT_INSTRUCTIONS,
  onViewBookings,
  onDownloadReceipt,
  onShare,
  className,
}: ConfirmationProps) {
  const [receiptLoading, setReceiptLoading] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowCheck(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleDownloadReceipt = useCallback(async () => {
    if (!onDownloadReceipt) return;
    setReceiptLoading(true);
    try {
      await onDownloadReceipt();
    } finally {
      setReceiptLoading(false);
    }
  }, [onDownloadReceipt]);

  const TransportIcon = TRANSPORT_ICONS[booking.type] || Helicopter;
  const typeLabel = TRANSPORT_LABELS[booking.type] || booking.type;
  const customer = booking.customer;
  const details = booking.details;

  return (
    <Card className={cn('w-full max-w-2xl mx-auto', className)} variant="elevated" padding="lg">
      <CardContent className="flex flex-col items-center pt-8 pb-6">
        {/* ── Success Animation ──────────────────────────────────────── */}
        <motion.div
          initial={{ scale: 0 }}
          animate={showCheck ? { scale: 1 } : {}}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
        >
          <motion.div
            initial={{ pathLength: 0 }}
            animate={showCheck ? { pathLength: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </motion.div>
        </motion.div>

        <CardTitle className="mt-4 text-center">Booking Confirmed!</CardTitle>
        <p className="mt-1 text-sm text-gray-500 text-center">
          Your booking request has been submitted successfully.
        </p>

        {/* ── Reference Code ─────────────────────────────────────────── */}
        <div className="mt-6 w-full rounded-xl border-2 border-dashed border-blue-200 bg-blue-50 p-4 text-center">
          <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">
            Booking Reference
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-blue-900 tracking-widest">
            {referenceCode}
          </p>
          <p className="mt-1 text-xs text-blue-500">
            Please save this reference for future correspondence.
          </p>
        </div>

        {/* ── Booking Details Summary ───────────────────────────────── */}
        <div className="mt-6 w-full space-y-4">
          <Separator />
          <Section title="Service Details">
            <DetailRow icon={<TransportIcon className="h-4 w-4" />} label="Type" value={typeLabel} />
            {details.tourId && (
              <DetailRow icon={<MapPin className="h-4 w-4" />} label="Tour" value={details.tourId} />
            )}
            <DetailRow
              icon={<Calendar className="h-4 w-4" />}
              label="Date"
              value={details.date ? formatDate(details.date) : '—'}
            />
            {details.time && (
              <DetailRow icon={<Clock className="h-4 w-4" />} label="Time" value={formatTime(details.time)} />
            )}
            {details.passengers && (
              <DetailRow icon={<Users className="h-4 w-4" />} label="Passengers" value={String(details.passengers)} />
            )}
          </Section>

          <Separator />

          <Section title="Customer Information">
            <DetailRow
              icon={<User className="h-4 w-4" />}
              label="Name"
              value={`${customer.firstName} ${customer.lastName}`}
            />
            <DetailRow icon={<Mail className="h-4 w-4" />} label="Email" value={customer.email} />
            <DetailRow icon={<Phone className="h-4 w-4" />} label="Phone" value={customer.phone} />
          </Section>

          <Separator />

          <Section title="Payment">
            <DetailRow
              icon={<Wallet className="h-4 w-4" />}
              label="Total"
              value={formatPrice(booking.price.amount, booking.price.currency)}
            />
            <DetailRow
              icon={<Wallet className="h-4 w-4" />}
              label="Status"
              value={booking.payment.status.charAt(0).toUpperCase() + booking.payment.status.slice(1)}
            />
          </Section>

          <Separator />

          {/* ── Next Steps ─────────────────────────────────────────── */}
          <Section title="What Happens Next">
            <ol className="space-y-2">
              {instructions.map((step, index) => (
                <li key={index} className="flex gap-2 text-sm text-gray-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Section>
        </div>

        {/* ── Action Buttons ────────────────────────────────────────── */}
        <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          {onViewBookings && (
            <Button variant="primary" onClick={onViewBookings} leftIcon={<Eye className="h-4 w-4" />}>
              View My Bookings
            </Button>
          )}
          {onDownloadReceipt && (
            <Button
              variant="outline"
              onClick={handleDownloadReceipt}
              loading={receiptLoading}
              leftIcon={!receiptLoading ? <Download className="h-4 w-4" /> : undefined}
            >
              Download Receipt
            </Button>
          )}
          {onShare && (
            <Button variant="outline" onClick={onShare} leftIcon={<Share2 className="h-4 w-4" />}>
              Share Confirmation
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Small section wrapper */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
        {title}
      </h4>
      {children}
    </div>
  );
}

/** Key-value detail row */
function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2 py-1">
      <span className="text-gray-400 shrink-0" aria-hidden="true">
        {icon}
      </span>
      <span className="min-w-[6rem] text-xs text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-900">{value}</span>
    </div>
  );
}
