/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin Plan Your Trip inquiries list page.
 *              Lists all inquiries submitted from the public Plan Your Trip form,
 *              with search, status filter, and detail view.
 * Author: AI Generated
 * Project: Yakspirit Adventures
 * --------------------------------------------------------------------------
 */

'use client';

import { useEffect, useState, type JSX } from 'react';
import { adminService } from '@/services/endpoints/admin';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import type { PlanYourTripInquiry, InquiryStatus } from '@/types/plan-your-trip';
import { Search, Calendar, Mail, Phone, User, MapPin, X } from 'lucide-react';

const statusOptions: InquiryStatus[] = ['new', 'contacted', 'converted', 'archived'];

const statusVariantMap: Record<InquiryStatus, 'info' | 'warning' | 'success' | 'default'> = {
  new: 'info',
  contacted: 'warning',
  converted: 'success',
  archived: 'default',
};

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

function formatBudget(min: number, max: number): string {
  if (!min && !max) return '—';
  return `$${min.toLocaleString()} – $${max.toLocaleString()}`;
}

export default function AdminPlanYourTripPage(): JSX.Element {
  const [inquiries, setInquiries] = useState<PlanYourTripInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | 'all'>('all');
  const [selected, setSelected] = useState<PlanYourTripInquiry | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadInquiries(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getPlanYourTripInquiries({
          search: search || undefined,
          status: statusFilter === 'all' ? undefined : statusFilter,
        });
        if (!cancelled) {
          setInquiries(response.data?.data ?? []);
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
  }, [search, statusFilter]);

  async function updateStatus(id: string, status: InquiryStatus): Promise<void> {
    try {
      const response = await adminService.updatePlanYourTripStatus(id, status);
      const updated = response.data;
      setInquiries((prev) => prev.map((i) => (i.id === id ? updated : i)));
      if (selected?.id === id) setSelected(updated);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update status.');
    }
  }

  async function deleteInquiry(id: string): Promise<void> {
    if (!window.confirm('Are you sure you want to delete this inquiry? This cannot be undone.')) {
      return;
    }
    try {
      await adminService.deletePlanYourTripInquiry(id);
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      if (selected?.id === id) setSelected(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete inquiry.');
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-navy-900">Plan Your Trip Inquiries</h1>
        <p className="mt-1 text-sm text-gray-600">
          View and manage all inquiries submitted from the Plan Your Trip form on the public site.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden="true" />
          <Input
            placeholder="Search by name, email, destination..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as InquiryStatus | 'all')}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-200"
        >
          <option value="all">All statuses</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="flex h-96 items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-navy-900" />
            <span className="text-sm font-medium text-gray-500">Loading inquiries...</span>
          </div>
        </div>
      ) : error ? (
        <ErrorState message={error} />
      ) : inquiries.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white text-center">
          <MapPin className="h-10 w-10 text-gray-300" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-gray-700">No inquiries found</p>
          <p className="mt-1 text-xs text-gray-500">
            Submitted inquiries will appear here once customers use the Plan Your Trip form.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Destination</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Travel Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Submitted</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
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
                    <div className="font-medium text-navy-900">{inquiry.fullName}</div>
                    <div className="text-xs text-gray-500">{inquiry.email}</div>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">{inquiry.destination || '—'}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {inquiry.dateType === 'exact'
                      ? `${inquiry.arrivalDate} → ${inquiry.departureDate}`
                      : inquiry.dateType === 'certain'
                        ? inquiry.travelMonth
                        : 'Flexible'}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-500">{formatDate(inquiry.createdAt)}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <Badge variant={statusVariantMap[inquiry.status]}>{inquiry.status}</Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm" onClick={(e) => e.stopPropagation()}>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelected(inquiry)}
                    >
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detail Modal */}
      <Modal
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
        title="Inquiry Details"
        size="lg"
      >
        {selected && (
          <div className="space-y-4">
            {/* Status bar */}
            <div className="flex items-center justify-between rounded-lg border border-navy-200 bg-navy-50 p-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">Status</p>
                <Badge variant={statusVariantMap[selected.status]}>{selected.status}</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {statusOptions.map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={selected.status === s ? 'primary' : 'ghost'}
                    disabled={selected.status === s}
                    onClick={() => updateStatus(selected.id, s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Contact</h3>
              <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  <span className="font-medium text-navy-900">{selected.fullName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  <a href={`mailto:${selected.email}`} className="text-navy-700 hover:underline">{selected.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  <a href={`tel:${selected.phone}`} className="text-navy-700 hover:underline">{selected.phone}</a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gray-400" aria-hidden="true" />
                  <span className="text-gray-700">{selected.country || '—'}</span>
                </div>
              </div>
            </div>

            {/* Trip details */}
            <div>
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Trip Details</h3>
              <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-gray-500">Travel Group</dt>
                  <dd className="font-medium text-navy-900">{selected.travelGroup}{selected.numberOfPeople ? ` (${selected.numberOfPeople})` : ''}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-500">Destination</dt>
                  <dd className="font-medium text-navy-900">{selected.destination || '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-500">Activity</dt>
                  <dd className="font-medium text-navy-900">{selected.activity || '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-500">Travel Dates</dt>
                  <dd className="font-medium text-navy-900">
                    {selected.dateType === 'exact'
                      ? `${selected.arrivalDate} → ${selected.departureDate}`
                      : selected.dateType === 'certain'
                        ? selected.travelMonth
                        : 'Flexible / Decide later'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-500">Accommodation</dt>
                  <dd className="font-medium text-navy-900 capitalize">{selected.accommodation}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-500">Budget (per person)</dt>
                  <dd className="font-medium text-navy-900">{formatBudget(selected.minBudget, selected.maxBudget)}</dd>
                </div>
                {selected.packages && selected.packages.length > 0 && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-gray-500">Add-on Packages</dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {selected.packages.map((pkg) => (
                        <Badge key={pkg} variant="default">{pkg}</Badge>
                      ))}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Message */}
            {selected.message && (
              <div>
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">Message</h3>
                <p className="rounded-md border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800">
                  {selected.message}
                </p>
              </div>
            )}

            {/* Submitted at */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              Submitted on {formatDate(selected.createdAt)}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-2 border-t border-gray-200 pt-4">
              <Button
                variant="ghost"
                onClick={() => deleteInquiry(selected.id)}
                className="text-red-600 hover:bg-red-50 hover:text-red-700"
              >
                <X className="h-4 w-4" />
                Delete
              </Button>
              <Button onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
