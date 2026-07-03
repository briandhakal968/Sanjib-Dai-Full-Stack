/**
 * Admin user create/edit form
 * @module Components/Admin/UserForm
 * @description Form for managing users in the admin panel.
 */

'use client';

import type { JSX } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod/v4';
import { adminService, type AdminUserInput } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { User } from '@/types/auth';

const userSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters').optional().or(z.literal('')),
  role: z.enum(['admin']),
});

type UserFormData = z.infer<typeof userSchema>;

interface UserFormProps {
  user?: User;
  /** Optional callback invoked after a successful create/update. */
  onSuccess?: () => void;
  /** Optional callback invoked when the user clicks Cancel. */
  onCancel?: () => void;
  /** Label for the submit button (default: "Create User" or "Update User"). */
  submitLabel?: string;
}

export function UserForm({ user, onSuccess, onCancel, submitLabel }: UserFormProps): JSX.Element {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: user
      ? {
          name: `${user.firstName} ${user.lastName}`.trim(),
          email: user.email,
          role: user.role as 'admin',
          password: '',
        }
      : {
          name: '',
          email: '',
          role: 'admin',
          password: '',
        },
  });

  const onSubmit = async (data: UserFormData): Promise<void> => {
    setSubmitError(null);
    setSubmitting(true);

    const payload: AdminUserInput = {
      name: data.name,
      email: data.email,
      role: data.role,
      password: data.password || undefined,
    };

    try {
      if (user) {
        await adminService.updateUser(user.id, payload);
      } else {
        if (!data.password) {
          setSubmitError('Password is required for new users.');
          setSubmitting(false);
          return;
        }
        await adminService.createUser(payload as Required<AdminUserInput>);
      }
      reset();
      onSuccess?.();
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'Failed to save user.');
    } finally {
      setSubmitting(false);
    }
  };

  const defaultSubmitLabel = user ? 'Update User' : 'Create User';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
          {submitError}
        </div>
      )}

      <Input label="Full Name" error={errors.name?.message} {...register('name')} />
      <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
      <Input
        label={user ? 'New Password (leave blank to keep current)' : 'Password'}
        type="password"
        error={errors.password?.message}
        {...register('password')}
      />

      <div>
        <label htmlFor="role" className="mb-1 block text-sm font-medium text-gray-900">
          Role
        </label>
        <select
          id="role"
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
          {...register('role')}
        >
          <option value="admin">Admin</option>
        </select>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : (submitLabel ?? defaultSubmitLabel)}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
