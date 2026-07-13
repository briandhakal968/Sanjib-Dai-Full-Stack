/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin Contact submissions list page.
 *              Lists all messages submitted from the public contact form,
 *              with search, read/unread filter, and detail view.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, useCallback, type JSX } from 'react';
import { adminService } from '@/services/endpoints/admin';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { AdminPagination } from '@/components/ui/admin-pagination';
import type { ContactSubmission } from '@/types/contact';
import {
  Search,
  Mail,
  Phone,
  User,
  MapPin,
  Calendar,
  Clock,
  Trash2,
  MessageSquare,
  AlertTriangle,
  Globe2,
  Inbox,
} from 'lucide-react';

const PAGE_SIZE = 40;

function formatDate(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function AdminContactPage(): JSX.Element {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [readFilter, setReadFilter] = useState<'all' | 'read' | 'unread'>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState<ContactSubmission | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactSubmission | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSubmissions(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getContactSubmissions({
          search: search || undefined,
          status: readFilter === 'all' ? undefined : readFilter,
          page,
          limit: PAGE_SIZE,
        });
        if (!cancelled) {
          const payload = response.data;
          setSubmissions(payload?.data ?? []);
          setTotalPages(payload?.meta?.totalPages ?? 1);
          setTotal(payload?.meta?.total ?? 0);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load contact submissions.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadSubmissions();

    return () => {
      cancelled = true;
    };
  }, [search, readFilter, page]);

  useEffect(() => {
    setPage(1);
  }, [search, readFilter]);

  async function openSubmission(sub: ContactSubmission): Promise<void> {
    setSelected(sub);
    // Refresh in background to capture readAt update.
    try {
      const response = await adminService.getContactSubmission(sub.id);
      const fresh = response.data;
      setSubmissions((prev) => prev.map((s) => (s.id === fresh.id ? fresh : s)));
      setSelected(fresh);
    } catch {
      // Keep the local selected submission if refresh fails.
    }
  }

  const requestDelete = useCallback((sub: ContactSubmission) => {
    setDeleteTarget(sub);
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
      await adminService.deleteContactSubmission(deleteTarget.id);
      setSubmissions((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setTotal((t) => Math.max(0, t - 1));
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to delete submission.';
      setDeleteError(msg);
    } finally {
      setDeleting(false);
    }
  }, [deleteTarget, selected]);

  const unreadCount = submissions.filter((s) => !s.readAt).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Contact Form Submissions</h1>
        <p className="font-medium mt-1 text-sm text-gray-900">
          View and manage all messages submitted from the public contact page.
          {unreadCount > 0 && (
            <span className="ml-2 inline-flex items-center rounded-full bg-yellow/10 px-2 py-0.5 text-xs font-semibold text-yellow">
              {unreadCount} unread
            </span>
          )}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text" aria-hidden="true" />
          <Input
            placeholder="Search by name, email, subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select
          aria-label="Filter by read status"
          value={readFilter}
          onChange={(e) => setReadFilter(e.target.value as 'all' | 'read' | 'unread')}
          className="rounded-md border border-gray-500 bg-white px-3 py-2 text-sm text-gray-900 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-text"
        >
          <option value="all">All messages</option>
          <option value="unread">Unread</option>
          <option value="read">Read</option>
        </select>
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading submissions...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : submissions.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white text-center">
          <MessageSquare className="h-10 w-10 text-text" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-gray-900">No submissions found</p>
          <p className="font-medium mt-1 text-xs text-gray-900">
            Submitted contact messages will appear here once customers use the contact form.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">From</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Subject</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Submitted</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {submissions.map((sub) => (
                  <tr
                    key={sub.id}
                    className="cursor-pointer transition-colors hover:bg-gray-50"
                    onClick={() => openSubmission(sub)}
                  >
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      <div className="font-medium text-text">{sub.name}</div>
                      <div className="text-xs text-gray-900">{sub.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      <div className="line-clamp-1 font-medium text-text">{sub.subject}</div>
                      <div className="line-clamp-1 text-xs text-gray-900">{sub.message}</div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{formatDate(sub.createdAt)}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      {sub.readAt ? (
                        <Badge variant="default">Read</Badge>
                      ) : (
                        <Badge variant="info">Unread</Badge>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => openSubmission(sub)}
                        >
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => requestDelete(sub)}
                          aria-label="Delete submission"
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
            itemCount={submissions.length}
            total={total}
            itemLabel="messages"
            loading={loading}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
        title={`Message from ${selected?.name ?? ''}`}
        description={selected ? `Submitted on ${formatDate(selected.createdAt)}` : undefined}
        size="full"
        className="flex max-h-[80vh] max-w-[70%] flex-col"
      >
        {selected && (
          <>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
            {/* Sender header card */}
            <div className="flex items-start gap-4 rounded-xl border border-gray-300 bg-gradient-to-br from-yellow/5 via-white to-white p-5">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow/15 text-base font-extrabold text-yellow"
                aria-hidden="true"
              >
                {getInitials(selected.name)}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-extrabold text-navy">{selected.name}</h3>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-900">
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-text hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {selected.email}
                  </a>
                  {selected.phone && (
                    <a
                      href={`tel:${selected.phone}`}
                      className="inline-flex items-center gap-1.5 font-medium text-text hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {selected.phone}
                    </a>
                  )}
                  {(selected.city || selected.country) && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {[selected.city, selected.country].filter(Boolean).join(', ')}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Subject + Message */}
            <section className="rounded-xl border border-gray-300 bg-white p-5">
              <div className="mb-3 flex items-start gap-2">
                <Inbox className="mt-0.5 h-3.5 w-3.5 shrink-0 text-text" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <h4 className="text-[10px] font-semibold uppercase tracking-wider text-gray-900">Subject</h4>
                  <p className="mt-0.5 text-base font-extrabold text-navy">{selected.subject}</p>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <h4 className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-gray-900">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Message
                </h4>
                <p className="whitespace-pre-wrap rounded-lg border border-gray-300 bg-gray-50 p-4 text-sm leading-relaxed text-text">
                  {selected.message}
                </p>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Sender details */}
              <section className="rounded-xl border border-gray-300 bg-white p-5">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <User className="h-3.5 w-3.5" />
                  Sender Details
                </h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Full Name</dt>
                      <dd className="font-semibold text-text">{selected.name || '—'}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Email</dt>
                      <dd className="break-all font-semibold text-text">
                        {selected.email ? (
                          <a href={`mailto:${selected.email}`} className="hover:underline">{selected.email}</a>
                        ) : '—'}
                      </dd>
                    </div>
                  </div>
                  {selected.phone && (
                    <div className="flex items-start gap-2">
                      <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Phone</dt>
                        <dd className="font-semibold text-text">
                          <a href={`tel:${selected.phone}`} className="hover:underline">{selected.phone}</a>
                        </dd>
                      </div>
                    </div>
                  )}
                  {selected.city && (
                    <div className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-normal text-gray-900">City</dt>
                        <dd className="font-semibold text-text">{selected.city}</dd>
                      </div>
                    </div>
                  )}
                  {selected.country && (
                    <div className="flex items-start gap-2">
                      <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Country</dt>
                        <dd className="font-semibold text-text">{selected.country}</dd>
                      </div>
                    </div>
                  )}
                </dl>
              </section>

              {/* Submission metadata */}
              <section className="rounded-xl border border-gray-300 bg-white p-5">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <Clock className="h-3.5 w-3.5" />
                  Submission Info
                </h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Submitted At</dt>
                      <dd className="font-semibold text-text">{formatDate(selected.createdAt)}</dd>
                    </div>
                  </div>
                </dl>
              </section>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-gray-200 pt-4">
              <Button
                variant="ghost"
                onClick={() => {
                  const target = selected;
                  setSelected(null);
                  if (target) requestDelete(target);
                }}
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
                Delete Submission
              </Button>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
          </>
        )}
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && cancelDelete()}
        title="Delete submission?"
        size="sm"
        showClose={false}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
          <p className="font-medium flex-1 text-sm text-gray-900">
            Are you sure you want to delete the message from{' '}
            <span className="font-semibold text-gray-900">
              {deleteTarget?.name ?? 'this sender'}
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
