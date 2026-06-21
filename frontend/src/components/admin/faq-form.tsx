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
import type { FAQ, FAQCategory } from '@/types/faq';

const faqSchema = z.object({
  question: z.string().min(1, 'Question is required'),
  answer: z.string().min(1, 'Answer is required'),
  category: z.string().min(1, 'Category is required'),
  order: z.string().min(1, 'Order is required'),
  isActive: z.boolean(),
});

type FAQFormData = z.infer<typeof faqSchema>;

interface FAQFormProps {
  faq?: FAQ;
}

export function FAQForm({ faq }: FAQFormProps): JSX.Element {
  const router = useRouter();
  const [categories, setCategories] = useState<FAQCategory[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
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
          category: faq.category,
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

  useEffect(() => {
    let cancelled = false;

    async function loadCategories(): Promise<void> {
      try {
        const response = await adminService.getFAQCategories();
        if (!cancelled) {
          setCategories(response.data);
        }
      } finally {
        if (!cancelled) {
          setCategoriesLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  const onSubmit = async (data: FAQFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    try {
      const payload = {
        question: data.question,
        answer: data.answer,
        category: data.category,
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
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            id="category"
            {...register('category')}
            className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>{cat.name}</option>
            ))}
          </select>
          {errors.category && <p className="mt-1.5 text-xs text-red-500">{errors.category.message}</p>}
        </div>

        <Input label="Display Order" type="number" min={0} error={errors.order?.message} {...register('order')} />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          {...register('isActive')}
          className="h-4 w-4 rounded border-gray-300 text-navy-600 focus:ring-navy-500"
        />
        <span className="text-sm font-medium text-gray-700">Active</span>
      </div>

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
