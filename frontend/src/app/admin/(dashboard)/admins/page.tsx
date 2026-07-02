/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin admins list page.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, useCallback, type JSX } from 'react';
import Link from 'next/link';
import { adminService } from '@/services/endpoints/admin';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import { AdminPagination } from '@/components/ui/admin-pagination';
import { UserForm } from '@/components/admin/user-form';
import { ShieldCheck, Plus, Trash2, AlertTriangle } from 'lucide-react';
import type { User } from '@/types/auth';

const PAGE_SIZE = 40;

export default function AdminAdminsPage(): JSX.Element {
  const [admins, setAdmins] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const loadAdmins = useCallback(async (opts?: { silent?: boolean }): Promise<void> => {
    try {
      if (!opts?.silent) setLoading(true);
      const response = await adminService.getUsers({
        search,
        role: 'admin',
        page,
        limit: PAGE_SIZE,
      });
      const payload = response.data;
      setAdmins(payload?.data ?? []);
      setTotalPages(payload?.meta?.totalPages ?? 1);
      setTotal(payload?.meta?.total ?? 0);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load admins.');
    } finally {
      if (!opts?.silent) setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    let cancelled = false;
    async function run(): Promise<void> {
      await loadAdmins();
      if (cancelled) return;
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [loadAdmins]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const openCreate = useCallback(() => setCreateOpen(true), []);
  const closeCreate = useCallback(() => setCreateOpen(false), []);

  const handleCreated = useCallback(() => {
    setCreateOpen(false);
    loadAdmins({ silent: true });
  }, [loadAdmins]);

  const requestDelete = useCallback((admin: User) => {
    setDeleteTarget(admin);
    setDeleteError(null);
  }, []);

  const cancelDelete = useCallback(() => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeleteError(null);
  }, [deleting]);

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await adminService.deleteUser(deleteTarget.id);
      setAdmins((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setTotal((t) => Math.max(0, t - 1));
      setDeleteTarget(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to delete admin.';
      setDeleteError(msg);
    } finally {
      setDeleting(false);
    }
  }, [deleteTarget]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-text">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold text-navy">Admins</h1>
        </div>
        <Button onClick={openCreate}>
          <Plus className="mr-1 h-4 w-4" />
          Add Admin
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
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : admins.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-medium text-gray-900">No admins found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Role</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {admins.map((admin) => (
                  <tr key={admin.id}>
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy">
                      {admin.firstName} {admin.lastName}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{admin.email}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      <Badge variant="warning">{admin.role}</Badge>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/admin/admins/${admin.id}/edit`}>Edit</Link>
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => requestDelete(admin)}
                          aria-label="Delete admin"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <AdminPagination
            page={page}
            totalPages={totalPages}
            itemCount={admins.length}
            total={total}
            itemLabel="admins"
            loading={loading}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Create admin modal */}
      <Modal
        open={createOpen}
        onOpenChange={(open) => !open && closeCreate()}
        title="Create Admin"
        description="Add a new administrator account."
        size="md"
      >
        <UserForm onSuccess={handleCreated} onCancel={closeCreate} submitLabel="Create Admin" />
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && cancelDelete()}
        title="Delete admin?"
        size="sm"
        showClose={false}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
          <p className="font-medium flex-1 text-sm text-gray-900">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-gray-900">
              {deleteTarget ? `${deleteTarget.firstName} ${deleteTarget.lastName}`.trim() || deleteTarget.email : 'this admin'}
            </span>
            ? This action cannot be undone.
          </p>
        </div>
        {deleteError && (
          <p className="mt-3 text-xs text-red-600">{deleteError}</p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={deleting}
            onClick={cancelDelete}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            disabled={deleting}
            onClick={confirmDelete}
          >
            {deleting ? 'Deleting…' : 'Delete'}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
