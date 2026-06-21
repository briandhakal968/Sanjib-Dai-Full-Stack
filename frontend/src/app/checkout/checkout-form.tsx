/**
 * --------------------------------------------------------------------------
 * File Name: checkout-form.tsx
 * Description: Modern guest checkout form for tour bookings. Collects full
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
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { CreditCard, MapPin, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { bookingService } from '@/services/endpoints/booking';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { formatPrice } from '@/lib/formatters';
import { placeholderImages } from '@/config/demo-images';
import type { Trek } from '@/types/trek';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(6, 'Phone number is required'),
  country: z.string().min(2, 'Country is required'),
  city: z.string().min(2, 'City is required'),
  date: z.string().min(1, 'Preferred date is required'),
  passengers: z.number().int().min(1, 'At least 1 passenger is required').max(20, 'Maximum 20 passengers'),
  specialRequests: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export interface CheckoutFormProps {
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
 * Renders a modern, visually appealing guest checkout form with a
 * multi-step layout, prominent booking summary, and security badges.
 */
export function CheckoutForm({ tour }: CheckoutFormProps): JSX.Element {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      passengers: 1,
    },
  });

  const passengers = watch('passengers') ?? 1;
  const totalPrice = tour.price.amount * passengers;
  const heroImage = tour.gallery[0]?.url ?? placeholderImages.tour;

  const onSubmit = async (data: CheckoutFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    try {
      const [firstName, ...rest] = data.fullName.trim().split(/\s+/);
      const lastName = rest.join(' ') || firstName;

      await bookingService.createBooking({
        type: 'helicopter_tour',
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

      router.push('/checkout/success');
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to complete booking. Please try again.');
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

        {/* Single combined card */}
        <motion.div
          custom={0}
          variants={sectionVariants}
          className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
        >
          <div className="space-y-5 p-6 sm:p-8">
            <Input
              id="checkout-fullname"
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
                id="checkout-email"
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
                id="checkout-phone"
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
                id="checkout-country"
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
                id="checkout-city"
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
              <Input
                id="checkout-date"
                type="date"
                label="Preferred Date"
                error={errors.date?.message}
                required
                size="lg"
                className="relative h-12 px-5 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-3 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
                {...register('date')}
              />
              <Input
                id="checkout-passengers"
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
              <label htmlFor="checkout-special" className="mb-1.5 block text-sm font-semibold text-gray-800">
                Special Requests
                <span className="ml-1 text-xs font-normal text-gray-500">(optional)</span>
              </label>
              <textarea
                id="checkout-special"
                rows={4}
                placeholder="Any dietary requirements, accessibility needs, or special occasions we should know about?"
                className="w-full rounded-lg border-2 border-gray-400 bg-white px-3 py-2.5 text-sm text-gray-950 placeholder:text-gray-600 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-navy-500"
                {...register('specialRequests')}
              />
            </div>

            {/* Complete Booking button inside the card */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={submitting}
              rightIcon={<CreditCard className="h-5 w-5" />}
              className="w-full bg-[#FD4620] py-4 text-base font-extrabold text-white shadow-lg shadow-gold-500/20 hover:bg-[#ca3719] sm:text-lg"
            >
              {submitting ? 'Processing...' : 'Complete Booking'}
            </Button>
            <p className="text-center text-xs text-gray-500">
              By completing this booking you agree to our Terms of Service and Privacy Policy.
            </p>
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
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-base font-extrabold text-white drop-shadow-md">{tour.title}</h3>
            </div>
          </div>

          {/* Quick facts */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-gray-100 px-6 py-5 text-sm text-gray-700">
            {tour.region && (
              <div className="inline-flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/10 text-gold-500">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-500">Region</div>
                  <div className="font-semibold">{tour.region}</div>
                </div>
              </div>
            )}
            <div className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/10 text-gold-500">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Duration</div>
                <div className="font-semibold">
                  {tour.duration.value} {tour.duration.unit}
                </div>
              </div>
            </div>
            <div className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold-500/10 text-gold-500">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Travellers</div>
                <div className="font-semibold">{passengers}</div>
              </div>
            </div>
          </div>

          {/* Price breakdown */}
          <div className="space-y-3 border-t border-gray-100 bg-gray-50 px-6 py-5">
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
                  <div className="text-2xl font-extrabold text-gold-500">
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
        </div>
      </aside>
    </div>
  );
}
