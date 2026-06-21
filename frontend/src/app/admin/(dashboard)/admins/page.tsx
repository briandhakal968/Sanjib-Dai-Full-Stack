/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin admins list page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Plus } from 'lucide-react';
import type { User } from '@/types/auth';

export default function AdminAdminsPage(): JSX.Element {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadAdmins(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getUsers({ search, role: 'admin' });
        if (!cancelled) {
          setAdmins(response.data?.data ?? []);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load admins.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadAdmins();

    return () => {
      cancelled = true;
    };
  }, [search]);

  async function handleDelete(id: string): Promise<void> {
    if (!confirm('Are you sure you want to delete this admin?')) return;

    try {
      await adminService.deleteUser(id);
      setAdmins((prev) => prev.filter((admin) => admin.id !== id));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete admin.');
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-100 text-navy-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-navy-900">Admins</h1>
        </div>
        <Button asChild>
          <Link href="/admin/admins/new">
            <Plus className="mr-1 h-4 w-4" />
            Add Admin
          </Link>
        </Button>
      </div>

      <div className="max-w-sm">
        <Input
          placeholder="Search admins..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
            <span className="text-sm font-medium text-gray-500">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Role</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {admins.map((admin) => (
                <tr key={admin.id}>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy-900">
                    {admin.firstName} {admin.lastName}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{admin.email}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <Badge variant="warning">{admin.role}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    <Button size="sm" variant="ghost" asChild>
                      <Link href={`/admin/admins/${admin.id}/edit`}>Edit</Link>
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600 hover:text-red-700" onClick={() => handleDelete(admin.id)}>
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
