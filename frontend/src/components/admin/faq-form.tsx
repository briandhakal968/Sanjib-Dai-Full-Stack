/**
 * Admin FAQ create/edit form
 * @module Components/Admin/FAQForm
 * @description Form for managing FAQs in the admin panel.
 */

'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import type { FAQ } from '@/types/faq';

const faqSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  answer: z.string().min(1, 'Answer is required'),
  category: z.string().optional(),
  order: z.string().min(1, 'Order is required'),
  isActive: z.boolean(),
});

type FAQFormData = z.infer<typeof faqSchema>;

interface FAQFormProps {
  faq?: FAQ;
}

export function FAQForm({ faq }: FAQFormProps): JSX.Element {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FAQFormData>({
    resolver: zodResolver(faqSchema),
    defaultValues: faq
      ? {
          question: faq.question,
          answer: faq.answer,
          category: faq.category ?? '',
          order: String(faq.order),
          isActive: faq.isActive,
        }
      : {
          question: '',
          answer: '',
          category: '',
          order: '0',
          isActive: true,
        },
  });

  const onSubmit = async (data: FAQFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    try {
      const payload = {
        question: data.question,
        answer: data.answer,
        category: data.category?.trim() ? data.category.trim() : undefined,
        order: Number(data.order),
        isActive: data.isActive,
      };

      if (faq) {
        await adminService.updateFAQ(faq.id, payload);
      } else {
        await adminService.createFAQ(payload);
      }
      router.push('/admin/faq');
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to save FAQ.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
          {submitError}
        </div>
      )}

      <Input label="Question" error={errors.question?.message} {...register('question')} />

      <Textarea label="Answer" rows={6} error={errors.answer?.message} {...register('answer')} />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Input
          label="Category (optional)"
          placeholder="e.g. General, Booking, Payments"
          error={errors.category?.message}
          {...register('category')}
        />

        <Input label="Display Order" type="number" min={0} error={errors.order?.message} {...register('order')} />
      </div>

      <Checkbox
        id="faq-active"
        label="Active"
        {...register('isActive')}
      />

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" variant="primary" loading={submitting} disabled={submitting}>
          {faq ? 'Update FAQ' : 'Add FAQ'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/admin/faq')}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
