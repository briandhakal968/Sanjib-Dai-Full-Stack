'use client';

import { useState, type JSX } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { apiClient } from '@/services/api/api-client';
import { Endpoints } from '@/constants/api-endpoints';
import {
  PlanYourTripForm,
  type PlanYourTripValues,
} from './plan-your-trip-form';

export function PlanYourTripFormWrapper(): JSX.Element {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: PlanYourTripValues): Promise<void> => {
    setIsSubmitting(true);
    setError(null);
    try {
      await apiClient.post(Endpoints.PLAN_YOUR_TRIP_PUBLIC, values);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : typeof err === 'object' && err !== null
            ? (err as Record<string, unknown>)?.message as string ?? 'Server error. Please try again or contact us directly.'
            : 'Something went wrong. Please try again or contact us directly.';
      setError(message);
      // eslint-disable-next-line no-console
      console.error('Plan Your Trip submission error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitAnother = (): void => {
    setSubmitted(false);
    setError(null);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-green-200 bg-green-50 p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-10 w-10 text-green-600" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-bold text-navy">Inquiry Submitted!</h2>
        <p className="font-medium mt-3 text-base text-gray-700">
          Thank you for choosing us for your adventure. Our travel experts have received
          your inquiry and will get back to you within 24 hours with a personalized
          itinerary.
        </p>
        <button
          type="button"
          onClick={handleSubmitAnother}
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-text"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <>
      {error && (
        <div
          role="alert"
          className="mx-auto mb-4 max-w-2xl rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          {error}
        </div>
      )}
      <PlanYourTripForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
    </>
  );
}
