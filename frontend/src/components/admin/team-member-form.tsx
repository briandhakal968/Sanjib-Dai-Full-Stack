/**
 * Admin team member create/edit form
 * @module Components/Admin/TeamMemberForm
 * @description Form for managing team members in the admin panel.
 */

'use client';

import type { JSX } from 'react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { TeamMember } from '@/types/team';

const teamMemberSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  role: z.string().min(1, 'Role is required'),
  image: z.string().min(1, 'Image URL is required'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  bio: z.string().optional(),
  order: z.string().min(1, 'Order is required'),
  isActive: z.boolean(),
});

type TeamMemberFormData = z.infer<typeof teamMemberSchema>;

interface TeamMemberFormProps {
  member?: TeamMember;
}

export function TeamMemberForm({ member }: TeamMemberFormProps): JSX.Element {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TeamMemberFormData>({
    resolver: zodResolver(teamMemberSchema),
    defaultValues: member
      ? {
          name: member.name,
          role: member.role,
          image: member.image,
          email: member.email ?? '',
          bio: member.bio ?? '',
          order: String(member.order),
          isActive: member.isActive,
        }
      : {
          name: '',
          role: '',
          image: '',
          email: '',
          bio: '',
          order: '0',
          isActive: true,
        },
  });

  const onSubmit = async (data: TeamMemberFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    try {
      const payload = {
        ...data,
        order: Number(data.order),
        email: data.email || undefined,
        bio: data.bio || undefined,
      };

      if (member) {
        await adminService.updateTeamMember(member.id, payload);
      } else {
        await adminService.createTeamMember(payload);
      }
      router.push('/admin/team');
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to save team member.');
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Input
          label="Full Name"
          error={errors.name?.message}
          {...register('name')}
        />
        <Input
          label="Role / Position"
          error={errors.role?.message}
          {...register('role')}
        />
      </div>

      <Input
        label="Photo URL"
        error={errors.image?.message}
        {...register('image')}
      />

      <Input
        label="Email (optional)"
        type="email"
        error={errors.email?.message}
        {...register('email')}
      />

      <Textarea
        label="Bio (optional)"
        rows={4}
        error={errors.bio?.message}
        {...register('bio')}
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Input
          label="Display Order"
          type="number"
          min={0}
          error={errors.order?.message}
          {...register('order')}
        />

        <div className="flex items-end">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              {...register('isActive')}
              className="h-4 w-4 rounded border-gray-300 text-navy-600 focus:ring-navy-500"
            />
            <span className="text-sm font-medium text-gray-700">Active</span>
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" variant="primary" loading={submitting} disabled={submitting}>
          {member ? 'Update Member' : 'Add Member'}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.push('/admin/team')}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
