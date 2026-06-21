/**
 * Admin tour create/edit form
 * @module Components/Admin/TourForm
 * @description Form for managing Trekking details in the admin panel.
 */

'use client';

import type { JSX } from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { adminService, type AdminTourInput } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import type { Trek } from '@/types/trek';

const tourFormSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  slug: z.string().min(1, 'Slug is required'),
  overview: z.string().min(1, 'Overview is required'),
  region: z.string().optional(),
  maxAltitude: z.string().min(1, 'Max altitude is required'),
  bestSeason: z.string().min(1, 'Best season is required'),
  groupSize: z.string().min(1, 'Group size is required'),
  priceAmount: z.number().min(0, 'Price must be positive'),
  priceCurrency: z.string().min(1, 'Currency is required'),
  durationValue: z.number().min(1, 'Duration is required'),
  durationUnit: z.enum(['minutes', 'hours', 'days', 'nights']),
  status: z.enum(['active', 'inactive', 'draft']),
  isPopular: z.boolean().optional(),
  highlightsJson: z.string().min(1, 'Highlights JSON is required'),
  itineraryJson: z.string().min(1, 'Itinerary JSON is required'),
  inclusionsJson: z.string().min(1, 'Inclusions JSON is required'),
  exclusionsJson: z.string().min(1, 'Exclusions JSON is required'),
  galleryJson: z.string().min(1, 'Gallery JSON is required'),
  faqsJson: z.string().min(1, 'FAQs JSON is required'),
  essentialInfoJson: z.string().min(1, 'Essential info JSON is required'),
  essentialInfoNote: z.string().optional(),
  routeInfoJson: z.string().min(1, 'Route info JSON is required'),
  departureInfoJson: z.string().min(1, 'Departure info JSON is required'),
});

type TourFormData = z.infer<typeof tourFormSchema>;

interface TourFormProps {
  tour?: Trek;
}

function safeJsonParse<T>(value: string): T | null {
  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

function toJsonString(value: unknown): string {
  return JSON.stringify(value ?? [], null, 2);
}

export function TourForm({ tour }: TourFormProps): JSX.Element {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<TourFormData>({
    resolver: zodResolver(tourFormSchema),
    defaultValues: tour
      ? {
          title: tour.title,
          slug: tour.slug,
          overview: tour.overview,
          region: tour.region,
          maxAltitude: tour.maxAltitude,
          bestSeason: tour.bestSeason,
          groupSize: tour.groupSize,
          priceAmount: tour.price.amount,
          priceCurrency: tour.price.currency,
          durationValue: tour.duration.value,
          durationUnit: tour.duration.unit,
          status: tour.status as 'active' | 'inactive' | 'draft',
          isPopular: tour.isPopular,
          highlightsJson: toJsonString(tour.highlights),
          itineraryJson: toJsonString(tour.itinerary),
          inclusionsJson: toJsonString(tour.inclusions),
          exclusionsJson: toJsonString(tour.exclusions),
          galleryJson: toJsonString(tour.gallery),
          faqsJson: toJsonString(tour.faqs),
          essentialInfoJson: toJsonString(tour.essentialInfo),
          essentialInfoNote: tour.essentialInfoNote ?? '',
          routeInfoJson: toJsonString(tour.routeInfo),
          departureInfoJson: toJsonString(tour.departureInfo),
        }
      : {
          title: '',
          slug: '',
          overview: '',
          region: '',
          maxAltitude: '',
          bestSeason: '',
          groupSize: '',
          priceAmount: 0,
          priceCurrency: 'USD',
          durationValue: 1,
          durationUnit: 'hours',
          status: 'active',
          isPopular: false,
          highlightsJson: '[]',
          itineraryJson: '[]',
          inclusionsJson: '[]',
          exclusionsJson: '[]',
          galleryJson: '[]',
          faqsJson: '[]',
          essentialInfoJson: '[]',
          essentialInfoNote: '',
          routeInfoJson: '{}',
          departureInfoJson: '{}',
        },
  });

  const onSubmit = async (data: TourFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    const payload: AdminTourInput = {
      title: data.title,
      slug: data.slug,
      overview: data.overview,
      highlights: safeJsonParse<Trek['highlights']>(data.highlightsJson) ?? [],
      itinerary: safeJsonParse<Trek['itinerary']>(data.itineraryJson) ?? [],
      inclusions: safeJsonParse<Trek['inclusions']>(data.inclusionsJson) ?? [],
      exclusions: safeJsonParse<Trek['exclusions']>(data.exclusionsJson) ?? [],
      gallery: safeJsonParse<Trek['gallery']>(data.galleryJson) ?? [],
      faqs: safeJsonParse<Trek['faqs']>(data.faqsJson) ?? [],
      essentialInfo: safeJsonParse<Trek['essentialInfo']>(data.essentialInfoJson) ?? [],
      essentialInfoNote: data.essentialInfoNote || undefined,
      routeInfo: safeJsonParse<Trek['routeInfo']>(data.routeInfoJson) ?? {
        origin: '',
        destination: '',
        totalDistance: '',
        totalFlightTime: '',
      },
      duration: { value: data.durationValue, unit: data.durationUnit },
      departureInfo: safeJsonParse<Trek['departureInfo']>(data.departureInfoJson) ?? {
        frequency: '',
        availableDays: [],
        departureTime: '',
        returnTime: '',
        meetingPoint: '',
      },
      price: { amount: data.priceAmount, currency: data.priceCurrency, label: '/Person' },
      discountPercent: 0,
      maxAltitude: data.maxAltitude,
      bestSeason: data.bestSeason,
      groupSize: data.groupSize,
      region: data.region,
      isPopular: data.isPopular ?? false,
      status: data.status,
    };

    try {
      if (tour) {
        await adminService.updateTour(tour.id, payload);
      } else {
        await adminService.createTour(payload);
      }
      router.push('/admin/tours');
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to save tour.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
          {submitError}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Input label="Title" error={errors.title?.message} {...register('title')} />
        <Input label="Slug" error={errors.slug?.message} {...register('slug')} />
      </div>

      <div>
        <label htmlFor="overview" className="mb-1 block text-sm font-medium text-gray-700">
          Overview
        </label>
        <textarea
          id="overview"
          rows={4}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500"
          {...register('overview')}
        />
        {errors.overview && <p className="mt-1 text-sm text-red-600">{errors.overview.message}</p>}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Input label="Region" {...register('region')} />
        <Input label="Max Altitude" error={errors.maxAltitude?.message} {...register('maxAltitude')} />
        <Input label="Best Season" error={errors.bestSeason?.message} {...register('bestSeason')} />
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Input label="Group Size" error={errors.groupSize?.message} {...register('groupSize')} />
        <Input label="Price" type="number" error={errors.priceAmount?.message} {...register('priceAmount', { valueAsNumber: true })} />
        <Input label="Currency" error={errors.priceCurrency?.message} {...register('priceCurrency')} />
        <Input label="Status" error={errors.status?.message} {...register('status')} />
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Input label="Duration Value" type="number" error={errors.durationValue?.message} {...register('durationValue', { valueAsNumber: true })} />
        <Input label="Duration Unit" error={errors.durationUnit?.message} {...register('durationUnit')} />
        <div className="flex items-center gap-2 pt-6">
          <Controller
            name="isPopular"
            control={control}
            render={({ field }) => (
              <Checkbox
                id="isPopular"
                checked={field.value}
                onCheckedChange={(checked) => field.onChange(checked === true)}
              />
            )}
          />
          <label htmlFor="isPopular" className="text-sm font-medium text-gray-700">
            Popular tour
          </label>
        </div>
      </div>

      {[
        { label: 'Highlights JSON', id: 'highlightsJson', error: errors.highlightsJson?.message },
        { label: 'Itinerary JSON', id: 'itineraryJson', error: errors.itineraryJson?.message },
        { label: 'Inclusions JSON', id: 'inclusionsJson', error: errors.inclusionsJson?.message },
        { label: 'Exclusions JSON', id: 'exclusionsJson', error: errors.exclusionsJson?.message },
        { label: 'Gallery JSON', id: 'galleryJson', error: errors.galleryJson?.message },
        { label: 'FAQs JSON', id: 'faqsJson', error: errors.faqsJson?.message },
        { label: 'Essential Info JSON', id: 'essentialInfoJson', error: errors.essentialInfoJson?.message },
        { label: 'Route Info JSON', id: 'routeInfoJson', error: errors.routeInfoJson?.message },
        { label: 'Departure Info JSON', id: 'departureInfoJson', error: errors.departureInfoJson?.message },
      ].map((field) => (
        <div key={field.id}>
          <label htmlFor={field.id} className="mb-1 block text-sm font-medium text-gray-700">
            {field.label}
          </label>
          <textarea
            id={field.id}
            rows={4}
            className="font-mono w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500"
            {...register(field.id as keyof TourFormData)}
          />
          {field.error && <p className="mt-1 text-sm text-red-600">{field.error}</p>}
        </div>
      ))}

      <div>
        <label htmlFor="essentialInfoNote" className="mb-1 block text-sm font-medium text-gray-700">
          Essential Info Note
        </label>
        <textarea
          id="essentialInfoNote"
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-navy-500 focus:outline-none focus:ring-1 focus:ring-navy-500"
          placeholder="Optional note displayed in a gold-highlighted box at the bottom of Essential Info section"
          {...register('essentialInfoNote')}
        />
        {errors.essentialInfoNote && <p className="mt-1 text-sm text-red-600">{errors.essentialInfoNote.message}</p>}
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : tour ? 'Update Tour' : 'Create Tour'}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.push('/admin/tours')}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
