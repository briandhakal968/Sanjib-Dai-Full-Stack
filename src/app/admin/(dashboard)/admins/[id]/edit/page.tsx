/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin edit admin page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { adminService } from '@/services/endpoints/admin';
import { UserForm } from '@/components/admin/user-form';
import { ErrorState } from '@/components/ui/error-state';
import type { User } from '@/types/auth';

export default function AdminEditAdminPage(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadUser(): Promise<void> {
      try {
        const response = await adminService.getUser(id);
        if (!cancelled) {
          setUser(response.data);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load admin.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl space-y-6">
        <h1 className="text-2xl font-bold text-navy">Edit Admin</h1>
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return <ErrorState message={error ?? 'Admin not found.'} />;
  }

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="text-2xl font-bold text-navy">Edit Admin</h1>
      <div className="max-w-xl">
        <UserForm
          user={user}
          onSuccess={() => router.push('/admin/admins')}
          onCancel={() => router.push('/admin/admins')}
        />
      </div>
    </div>
  );
}
