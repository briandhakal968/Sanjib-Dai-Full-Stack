/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin Plan Your Trip inquiries list page.
 *              Lists all inquiries submitted from the public Plan Your Trip form,
 *              with search and detail view.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, useCallback, type JSX } from 'react';
import { adminService } from '@/services/endpoints/admin';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { AdminPagination } from '@/components/ui/admin-pagination';
import type { PlanYourTripInquiry } from '@/types/plan-your-trip';
import {
  Search,
  Calendar,
  Mail,
  Phone,
  User,
  MapPin,
  Trash2,
  AlertTriangle,
  Globe2,
  Users,
  Compass,
  Wallet,
  MessageSquare,
  Tag,
  Send,
  Clock,
} from 'lucide-react';

const PAGE_SIZE = 40;

function formatDate(iso: string): string {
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

function formatDateOnly(iso: string): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatBudget(min: number, max: number): string {
  if (!min && !max) return '—';
  return `$${min.toLocaleString()} – $${max.toLocaleString()}`;
}

function travelGroupLabel(value: PlanYourTripInquiry['travelGroup']): string {
  if (value === 'single') return 'Solo';
  if (value === 'group') return 'Group';
  return 'Not Sure';
}

function dateTypeLabel(value: PlanYourTripInquiry['dateType']): string {
  if (value === 'exact') return 'Exact Dates';
  if (value === 'certain') return 'Certain Month';
  return 'Flexible';
}

function accommodationLabel(value: PlanYourTripInquiry['accommodation']): string {
  if (value === 'basic') return 'Basic Tea Houses';
  if (value === 'luxury') return 'Luxury Lodges';
  if (value === 'tents') return 'Tented Camps';
  return 'Self Book';
}

function activityLabel(value: string): string {
  if (value === 'trekking') return 'Trekking';
  if (value === 'peak-climbing') return 'Peak Climbing';
  if (value === 'mountain-biking') return 'Mountain Biking';
  return value || '—';
}

function formatTripName(packages: string[]): string {
  if (!packages || packages.length === 0) return '—';
  if (packages.length === 1) return packages[0];
  return `${packages[0]} +${packages.length - 1}`;
}

export default function AdminPlanYourTripPage(): JSX.Element {
  const [inquiries, setInquiries] = useState<PlanYourTripInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState<PlanYourTripInquiry | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<PlanYourTripInquiry | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadInquiries(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getPlanYourTripInquiries({
          search: search || undefined,
          page,
          limit: PAGE_SIZE,
        });
        if (!cancelled) {
          const payload = response.data;
          setInquiries(payload?.data ?? []);
          setTotalPages(payload?.meta?.totalPages ?? 1);
          setTotal(payload?.meta?.total ?? 0);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load inquiries.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadInquiries();

    return () => {
      cancelled = true;
    };
  }, [search, page]);

  useEffect(() => {
    setPage(1);
  }, [search]);

  const requestDelete = useCallback((inquiry: PlanYourTripInquiry) => {
    setDeleteTarget(inquiry);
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
      await adminService.deletePlanYourTripInquiry(deleteTarget.id);
      setInquiries((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      setTotal((t) => Math.max(0, t - 1));
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to delete inquiry.';
      setDeleteError(msg);
    } finally {
      setDeleting(false);
    }
  }, [deleteTarget, selected]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy">Plan Your Trip Inquiries</h1>
        <p className="font-medium mt-1 text-sm text-gray-900">
          View and manage all inquiries submitted from the Plan Your Trip form on the public site.
        </p>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-900" aria-hidden="true" />
          <Input
            placeholder="Search by name, email, destination..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-text" />
            <span className="text-sm font-medium text-gray-900">Loading inquiries...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : inquiries.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white text-center">
          <MapPin className="h-10 w-10 text-gray-900" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-gray-900">No inquiries found</p>
          <p className="font-medium mt-1 text-xs text-gray-900">
            Submitted inquiries will appear here once customers use the Plan Your Trip form.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Trip Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Travel Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Budget</th>
                  <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-900">Submitted</th>
                  <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {inquiries.map((inquiry) => (
                  <tr
                    key={inquiry.id}
                    className="cursor-pointer transition-colors hover:bg-gray-50"
                    onClick={() => setSelected(inquiry)}
                  >
                    <td className="whitespace-nowrap px-6 py-4 text-sm">
                      <div className="font-medium text-text">{inquiry.fullName}</div>
                      <div className="text-xs text-gray-900">{inquiry.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="font-medium text-text">{formatTripName(inquiry.packages)}</div>
                      {inquiry.packages && inquiry.packages.length > 1 && (
                        <div className="text-xs text-gray-900">
                          {inquiry.packages.slice(1).join(', ')}
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                      {inquiry.dateType === 'exact'
                        ? `${inquiry.arrivalDate} → ${inquiry.departureDate}`
                        : inquiry.dateType === 'certain'
                          ? inquiry.travelMonth
                          : 'Flexible'}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                      {inquiry.budgetType === 'later' ? 'TBD' : formatBudget(inquiry.minBudget, inquiry.maxBudget)}
                    </td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">{formatDate(inquiry.createdAt)}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-right text-sm" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex items-center justify-end gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelected(inquiry)}
                        >
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => requestDelete(inquiry)}
                          aria-label="Delete inquiry"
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
            itemCount={inquiries.length}
            total={total}
            itemLabel="inquiries"
            loading={loading}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
        title={`Inquiry from ${selected?.fullName ?? ''}`}
        description={selected ? `Submitted on ${formatDate(selected.createdAt)}` : undefined}
        size="full"
        className="flex max-h-[90vh] max-w-[70%] flex-col"
      >
        {selected && (
          <>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto pr-1">
            {/* Section 1 — Contact Information */}
            <section className="rounded-xl border border-gray-300 bg-white p-5">
              <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                <User className="h-3.5 w-3.5" />
                Contact Information
              </h3>
              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-start gap-2">
                  <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Full Name</dt>
                    <dd className="font-semibold text-text">{selected.fullName || '—'}</dd>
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
                <div className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Phone</dt>
                    <dd className="font-semibold text-text">
                      {selected.phone ? (
                        <a href={`tel:${selected.phone}`} className="hover:underline">{selected.phone}</a>
                      ) : '—'}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Country</dt>
                    <dd className="font-semibold text-text">{selected.country || '—'}</dd>
                  </div>
                </div>
              </dl>
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Section 2 — Travel Group */}
              <section className="rounded-xl border border-gray-300 bg-white p-5">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <Users className="h-3.5 w-3.5" />
                  Travel Group
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Group Type</dt>
                    <dd className="font-semibold text-text">{travelGroupLabel(selected.travelGroup)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Number of Travellers</dt>
                    <dd className="font-semibold text-text">
                      {selected.numberOfPeople || '—'}
                      {selected.numberOfPeople === '1' ? ' person' : selected.numberOfPeople ? ' people' : ''}
                    </dd>
                  </div>
                </dl>
              </section>

              {/* Section 3 — Travel Dates */}
              <section className="rounded-xl border border-gray-300 bg-white p-5">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <Calendar className="h-3.5 w-3.5" />
                  Travel Dates
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Date Preference</dt>
                    <dd className="font-semibold text-text">{dateTypeLabel(selected.dateType)}</dd>
                  </div>
                  {selected.dateType === 'exact' && (
                    <>
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Arrival Date</dt>
                        <dd className="font-semibold text-text">{formatDateOnly(selected.arrivalDate)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Departure Date</dt>
                        <dd className="font-semibold text-text">{formatDateOnly(selected.departureDate)}</dd>
                      </div>
                    </>
                  )}
                  {selected.dateType === 'certain' && (
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Preferred Month</dt>
                      <dd className="font-semibold text-text">{selected.travelMonth || '—'}</dd>
                    </div>
                  )}
                  {selected.dateType === 'later' && (
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Status</dt>
                      <dd className="font-semibold text-text">Flexible / Decide later</dd>
                    </div>
                  )}
                </dl>
              </section>
            </div>

            {/* Section 4 — Trip Details */}
            <section className="rounded-xl border border-gray-300 bg-white p-5">
              <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                <Compass className="h-3.5 w-3.5" />
                Trip Details
              </h3>
              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="text-xs font-normal text-gray-900">Region</dt>
                  <dd className="font-semibold text-text">{selected.destination || '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs font-normal text-gray-900">Activity</dt>
                  <dd className="font-semibold text-text">{activityLabel(selected.activity)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-normal text-gray-900">Accommodation</dt>
                  <dd className="font-semibold text-text">{accommodationLabel(selected.accommodation)}</dd>
                </div>
                {selected.packages && selected.packages.length > 0 && (
                  <div className="sm:col-span-2 lg:col-span-3">
                    <dt className="text-xs font-normal text-gray-900">Tours / Packages of Interest</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {selected.packages.map((pkg) => (
                        <span
                          key={pkg}
                          className="inline-flex items-center gap-1 rounded-full border-2 border-yellow/40 bg-yellow/10 px-3 py-1 text-xs font-semibold text-text"
                        >
                          <Tag className="h-3 w-3" />
                          {pkg}
                        </span>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {/* Section 5 — Budget */}
              <section className="rounded-xl border border-gray-300 bg-white p-5">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <Wallet className="h-3.5 w-3.5" />
                  Budget
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Budget Preference</dt>
                    <dd className="font-semibold text-text">
                      {selected.budgetType === 'budget' ? 'Has a specific budget' : 'Decide later'}
                    </dd>
                  </div>
                  {selected.budgetType === 'budget' && (
                    <>
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Minimum (per person)</dt>
                        <dd className="font-semibold text-text">${selected.minBudget.toLocaleString()}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Maximum (per person)</dt>
                        <dd className="text-lg font-extrabold text-text">
                          ${selected.maxBudget.toLocaleString()}
                        </dd>
                      </div>
                    </>
                  )}
                </dl>
              </section>

              {/* Section 6 — Submission Info */}
              <section className="rounded-xl border border-gray-300 bg-white p-5">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <Clock className="h-3.5 w-3.5" />
                  Submission
                </h3>
                <dl className="space-y-3 text-sm">
                  <div className="flex items-start gap-2">
                    <Send className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Submitted At</dt>
                      <dd className="font-semibold text-text">{formatDate(selected.createdAt)}</dd>
                    </div>
                  </div>
                  {selected.updatedAt && selected.updatedAt !== selected.createdAt && (
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-normal text-gray-900">Last Updated</dt>
                        <dd className="font-semibold text-text">{formatDate(selected.updatedAt)}</dd>
                      </div>
                    </div>
                  )}
                </dl>
              </section>
            </div>

            {/* Section 7 — Message */}
            {selected.message && (
              <section className="rounded-xl border border-gray-300 bg-gray-50 p-5">
                <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                  <MessageSquare className="h-3.5 w-3.5" />
                  Additional Message
                </h3>
                <p className="whitespace-pre-wrap rounded-lg border border-gray-300 bg-white p-4 text-sm text-text">
                  {selected.message}
                </p>
              </section>
            )}

            {/* Actions */}
          </div>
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
                Delete Inquiry
              </Button>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </div>
          </>
        )}
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && cancelDelete()}
        title="Delete inquiry?"
        size="sm"
        showClose={false}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
          <p className="font-medium flex-1 text-sm text-gray-900">
            Are you sure you want to delete the inquiry from{' '}
            <span className="font-semibold text-gray-900">
              {deleteTarget?.fullName ?? 'this customer'}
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
