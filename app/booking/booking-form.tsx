/**
 * --------------------------------------------------------------------------
 * File Name: booking-form.tsx
 * Description: Modern guest booking form for tour reservations. Collects full
 *              name, contact details, location (country/city), preferred
 *              travel date, passengers, and special requests. Submits via
 *              the booking API and routes to the success page on completion.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useState } from 'react';
import type { JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { CreditCard, MapPin, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { bookingService } from '@/services/endpoints/booking';
import { errorHandler } from '@/services/error-handler';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MultiMonthCalendar } from '@/components/features/booking/multi-month-calendar';
import { formatPrice } from '@/lib/formatters';
import { placeholderImages } from '@/config/demo-images';
import { Routes } from '@/constants/routes';
import type { Trek } from '@/types/trek';

const bookingSchema = z.object({
  fullName: z
    .string()
    .min(2, 'Full name is required')
    .regex(/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u, 'Name cannot contain numbers'),
  email: z.string().email('Valid email is required'),
  phone: z
    .string()
    .min(6, 'Phone number is required')
    .regex(/^\+?[\d\s\-()]+$/, 'Phone can only contain digits, +, -, spaces, and parentheses'),
  country: z
    .string()
    .min(2, 'Country is required')
    .regex(/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u, 'Country cannot contain numbers'),
  city: z
    .string()
    .min(2, 'City is required')
    .regex(/^(?![\d\s]+$)[\p{L}\s\-'.]+$/u, 'City cannot contain numbers'),
  date: z.string().min(1, 'Preferred date is required'),
  passengers: z.number().int().min(1, 'At least 1 passenger is required').max(20, 'Maximum 20 passengers'),
  specialRequests: z.string().optional(),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export interface BookingFormProps {
  /** Tour being booked */
  tour: Trek;
}

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: easeOut },
  }),
};

/**
 * Renders a modern, visually appealing guest booking form with a
 * multi-step layout, prominent booking summary, and security badges.
 */
export function BookingForm({ tour }: BookingFormProps): JSX.Element {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: 'onChange',
    defaultValues: {
      passengers: 1,
    },
  });

  const passengers = watch('passengers') ?? 1;
  const totalPrice = tour.price.amount * passengers;
  const heroImage = tour.gallery[0]?.url ?? placeholderImages.tour;

  const onSubmit = async (data: BookingFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    try {
      const [firstName, ...rest] = data.fullName.trim().split(/\s+/);
      const lastName = rest.join(' ') || firstName;

      await bookingService.createBooking({
        type: tour.category,
        customerInfo: {
          firstName,
          lastName,
          email: data.email,
          phone: data.phone,
          country: data.country,
          city: data.city,
        },
        details: {
          tourId: tour.id,
          tourTitle: tour.title,
          tourSlug: tour.slug,
          date: data.date,
          passengers: data.passengers,
          specialRequests: data.specialRequests,
        },
        price: {
          amount: totalPrice,
          currency: tour.price.currency,
          label: tour.price.label,
        },
      });

      router.push('/booking/success');
    } catch (err: unknown) {
      setSubmitError(errorHandler.getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
      {/* Form column */}
      <motion.form
        onSubmit={handleSubmit(onSubmit)}
        initial="hidden"
        animate="visible"
        className="space-y-6"
        noValidate
      >
        {submitError && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
            {submitError}
          </div>
        )}

        {/* Multi-month calendar at the top */}
        <motion.div custom={0} variants={sectionVariants}>
          <MultiMonthCalendar
            value={watch('date') ?? ''}
            onChange={(val) => setValue('date', val, { shouldValidate: true })}
          />
          {errors.date?.message && (
            <p className="mt-2 text-xs font-medium text-red-600" role="alert">
              {errors.date.message}
            </p>
          )}
        </motion.div>

        {/* Single combined card */}
        <motion.div
          custom={0}
          variants={sectionVariants}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="space-y-5 p-4 sm:p-6 lg:p-8">
            <Input
              id="booking-fullname"
              label="Full Name"
              placeholder="Enter your name"
              error={errors.fullName?.message}
              autoComplete="name"
              required
              size="lg"
              className="h-12 px-5"
              {...register('fullName')}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id="booking-email"
                type="email"
                label="Email Address"
                placeholder="Enter your email"
                error={errors.email?.message}
                autoComplete="email"
                required
                size="lg"
                className="h-12 px-5"
                {...register('email')}
              />
              <Input
                id="booking-phone"
                type="tel"
                label="Phone Number"
                placeholder="Enter your phone"
                error={errors.phone?.message}
                autoComplete="tel"
                required
                size="lg"
                className="h-12 px-5"
                {...register('phone')}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Input
                id="booking-country"
                label="Country"
                placeholder="Enter your country"
                error={errors.country?.message}
                autoComplete="country-name"
                required
                size="lg"
                className="h-12 px-5"
                {...register('country')}
              />
              <Input
                id="booking-city"
                label="City"
                placeholder="Enter your city"
                error={errors.city?.message}
                autoComplete="address-level2"
                required
                size="lg"
                className="h-12 px-5"
                {...register('city')}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-800">
                  Preferred Date
                  <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>
                </label>
                <div className="flex h-12 w-full items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-5 text-sm text-gray-900">
                  <Calendar className="h-5 w-5 shrink-0 text-[#d9991a]" aria-hidden="true" />
                  <span className="flex-1 font-semibold">
                    {watch('date')
                      ? format(new Date(watch('date') + 'T00:00:00'), 'EEEE, MMMM d, yyyy')
                      : 'Please select a date from the calendar above'}
                  </span>
                </div>
              </div>
              <Input
                id="booking-passengers"
                type="number"
                label="Travellers"
                min={1}
                max={20}
                error={errors.passengers?.message}
                required
                size="lg"
                className="h-12 px-5"
                {...register('passengers', { valueAsNumber: true })}
              />
            </div>
            <div>
              <label htmlFor="booking-special" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Special Requests
                <span className="ml-1 text-xs font-normal text-gray-500">(optional)</span>
              </label>
              <textarea
                id="booking-special"
                rows={4}
                placeholder="Any dietary requirements, accessibility needs, or special occasions we should know about?"
                className="w-full rounded-lg border-2 border-gray-400 bg-white px-3 py-2.5 text-sm text-gray-950 placeholder:text-gray-600 transition-colors focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-text"
                {...register('specialRequests')}
              />
            </div>

            {/* Terms and conditions checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="agreeToTerms"
                {...register('agreeToTerms')}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-[#d9991a] focus:ring-[#d9991a]"
              />
              <label htmlFor="agreeToTerms" className="text-xs text-gray-500">
                By completing this booking you agree to our{' '}
                <Link href={Routes.TERMS_OF_SERVICE} className="font-medium text-gray-700 underline hover:text-[#d9991a]" target="_blank" rel="noopener noreferrer">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link href={Routes.PRIVACY_POLICY} className="font-medium text-gray-700 underline hover:text-[#d9991a]" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </Link>.
              </label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-xs text-red-500">{errors.agreeToTerms.message}</p>
            )}

            {/* Complete Booking button inside the card */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              rightIcon={<CreditCard className="h-5 w-5" />}
              className="w-full bg-[#d9991a] py-4 text-base font-extrabold text-white shadow-lg shadow-yellow/20 hover:bg-[#b37a12] sm:text-lg"
            >
              {submitting ? 'Processing...' : 'Complete Booking'}
            </Button>
          </div>
        </motion.div>
      </motion.form>

      {/* Booking Summary */}
      <aside className="h-fit lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
          {/* Tour image + details */}
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={heroImage}
              alt={tour.title}
              fill
              sizes="(max-width: 1024px) 100vw, 400px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <Clock className="h-3.5 w-3.5 text-yellow" aria-hidden="true" />
              <span>{tour.duration.value} {tour.duration.unit}</span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-base font-extrabold text-white drop-shadow-md">{tour.title}</h3>
            </div>
          </div>

          {/* Quick facts */}
          {tour.region && (
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-b border-gray-100 px-4 py-4 text-xs sm:gap-x-6 sm:gap-y-3 sm:px-6 sm:py-5 sm:text-sm text-gray-700">
              <div className="inline-flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow/10 text-yellow">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Region</div>
                  <div className="font-semibold">{tour.region}</div>
                </div>
              </div>
            </div>
          )}

          {/* Price breakdown */}
          <div className="space-y-3 border-t border-gray-100 bg-gray-50 px-4 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Price per person</span>
              <span className="font-semibold text-gray-900">
                {formatPrice(tour.price)}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Travellers</span>
              <span className="font-semibold text-gray-900">× {passengers}</span>
            </div>
            <div className="border-t border-dashed border-gray-200 pt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-gray-700">Total</span>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-yellow">
                    {formatPrice({
                      amount: totalPrice,
                      currency: tour.price.currency,
                      label: '',
                    })}
                  </div>
                  {tour.price.label && (
                    <div className="text-xs text-gray-500">{tour.price.label}</div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Pricing notes */}
          <div className="border-t border-gray-100 px-4 py-4 sm:px-6 sm:py-5">
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              Pricing Notes
            </h4>
            <ul className="space-y-2 text-sm leading-relaxed text-gray-600">
              <li className="flex gap-2">
                <span aria-hidden="true" className="text-yellow">•</span>
                <span>The advertised price is based on two travellers sharing a twin or double room.</span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="text-yellow">•</span>
                <span>A single supplement applies to solo travellers and to travellers requiring a single room in an odd-numbered group.</span>
              </li>
              <li className="flex gap-2">
                <span aria-hidden="true" className="text-yellow">•</span>
                <span>The single supplement amount varies depending on the accommodation and trip itinerary.</span>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
