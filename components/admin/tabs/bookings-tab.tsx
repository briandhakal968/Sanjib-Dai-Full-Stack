'use client';

import { useEffect, useState, useCallback, type JSX } from 'react';
import { adminService } from '@/services/endpoints/admin';
import { Input } from '@/components/ui/input';
import { ErrorState } from '@/components/ui/error-state';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AdminPagination } from '@/components/ui/admin-pagination';
import { Modal } from '@/components/ui/modal';
import type { Booking, BookingType } from '@/types/booking';
import { BookingStatus } from '@/types/booking';
import { trekService } from '@/services/endpoints/trekking';
import { AlertTriangle, ChevronDown, ChevronRight, Mail, Phone, User, MapPin, Calendar, CreditCard, Tag, Globe2, MapPinned, Trash2 } from 'lucide-react';

const statusOptions: Booking['status'][] = [
  BookingStatus.PENDING,
  BookingStatus.CONFIRMED,
  BookingStatus.CANCELLED,
  BookingStatus.COMPLETED,
];

const PAGE_SIZE = 40;

const TYPE_LABELS: Record<string, string> = {
  trekking: 'Trekking',
  'peak-climbing': 'Peak Climbing',
  'mountain-biking': 'Mountain Biking',
  seat_sharing: 'Seat Sharing',
  custom: 'Custom',
};

function formatType(type: BookingType | string): string {
  return TYPE_LABELS[type] ?? type;
}

function formatDate(iso?: string | null): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function statusPillClasses(status: string): string {
  if (status === 'confirmed') return 'border-green-300 text-green-700';
  if (status === 'cancelled') return 'border-red-300 text-red-700';
  if (status === 'pending') return 'border-yellow/40 text-yellow';
  return 'border-gray-300 text-gray-700';
}

const tourTitleCache = new Map<string, string>();

function useTourTitle(tourId?: string | null, storedTitle?: string | null): string | null {
  const [title, setTitle] = useState<string | null>(storedTitle ?? null);
  useEffect(() => {
    if (storedTitle) {
      setTitle(storedTitle);
      return;
    }
    if (!tourId) {
      setTitle(null);
      return;
    }
    if (tourTitleCache.has(tourId)) {
      setTitle(tourTitleCache.get(tourId)!);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await trekService.getBySlug(tourId);
        if (cancelled) return;
        const found = res?.data?.title ?? null;
        if (found) {
          tourTitleCache.set(tourId, found);
          setTitle(found);
        }
      } catch {
        // ignore
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [tourId, storedTitle]);
  return title;
}

export default function BookingsTab(): JSX.Element {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadBookings(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getBookings({
          search,
          status: statusFilter || undefined,
          page,
          limit: PAGE_SIZE,
        });
        if (!cancelled) {
          const payload = response.data;
          setBookings(payload?.data ?? []);
          setTotalPages(payload?.meta?.totalPages ?? 1);
          setTotal(payload?.meta?.total ?? 0);
          setError(null);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load bookings.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadBookings();

    return () => {
      cancelled = true;
    };
  }, [search, statusFilter, page]);

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter]);

  const updateStatus = useCallback(async (id: string, status: Booking['status'], cancellationReason?: string) => {
    try {
      const response = await adminService.updateBookingStatus(id, status, undefined, cancellationReason);
      setBookings((prev) => prev.map((b) => (b.id === id ? response.data : b)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update booking.');
    }
  }, []);

  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const [cancelReason, setCancelReason] = useState('');
  const [cancelError, setCancelError] = useState<string | null>(null);

  const requestCancel = useCallback((booking: Booking) => {
    setCancelTarget(booking);
    setCancelReason('');
    setCancelError(null);
  }, []);

  const confirmCancel = useCallback(async () => {
    if (!cancelTarget) return;
    if (!cancelReason.trim()) {
      setCancelError('Please provide a cancellation reason.');
      return;
    }
    await updateStatus(cancelTarget.id, 'cancelled' as Booking['status'], cancelReason.trim());
    setCancelTarget(null);
    setCancelReason('');
    setCancelError(null);
  }, [cancelTarget, cancelReason, updateStatus]);

  const cancelCancel = useCallback(() => {
    setCancelTarget(null);
    setCancelReason('');
    setCancelError(null);
  }, []);

  const [deleteTarget, setDeleteTarget] = useState<Booking | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const requestDelete = useCallback((booking: Booking) => {
    setDeleteTarget(booking);
    setDeleteError(null);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError(null);
    try {
      await adminService.deleteBooking(deleteTarget.id);
      setBookings((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setTotal((t) => Math.max(0, t - 1));
      setDeleteTarget(null);
      if (expandedId === deleteTarget.id) setExpandedId(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to delete booking.';
      setDeleteError(msg);
    } finally {
      setDeleting(false);
    }
  }, [deleteTarget, expandedId]);

  const cancelDelete = useCallback(() => {
    if (deleting) return;
    setDeleteTarget(null);
    setDeleteError(null);
  }, [deleting]);

  const toggleExpanded = useCallback((id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <div className="max-w-sm flex-1">
          <Input
            placeholder="Search bookings..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="ml-auto rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
        >
          <option value="">All Status</option>
          {statusOptions.map((s) => (
            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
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
      ) : bookings.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white text-center">
          <Calendar className="h-10 w-10 text-text" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-gray-900">No bookings found</p>
          <p className="font-medium mt-1 text-xs text-gray-900">
            New bookings will appear here once customers complete a booking.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              isOpen={expandedId === booking.id}
              onToggle={() => toggleExpanded(booking.id)}
              onUpdateStatus={(s, reason) => updateStatus(booking.id, s, reason)}
              onRequestDelete={() => requestDelete(booking)}
              onRequestCancel={() => requestCancel(booking)}
            />
          ))}

          <AdminPagination
            page={page}
            totalPages={totalPages}
            itemCount={bookings.length}
            total={total}
            itemLabel="bookings"
            loading={loading}
            onPageChange={setPage}
          />
        </div>
      )}

      {/* Delete confirmation modal */}
      <Modal
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && cancelDelete()}
        title="Delete booking?"
        size="sm"
        showClose={false}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-5 w-5 text-red-600" aria-hidden="true" />
          </div>
          <p className="font-medium flex-1 text-sm text-gray-900">
            Are you sure you want to delete the booking for{' '}
            <span className="font-semibold text-gray-900">
              {deleteTarget?.customer?.firstName
                ? `${deleteTarget.customer.firstName} ${deleteTarget.customer.lastName ?? ''}`.trim()
                : 'this customer'}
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

      {/* Cancellation reason modal */}
      <Modal
        open={cancelTarget !== null}
        onOpenChange={(open) => !open && cancelCancel()}
        title="Cancel Booking"
        size="sm"
        showClose={false}
      >
        <p className="text-sm text-gray-600">
          Please provide a reason for cancelling the booking for{' '}
          <span className="font-semibold text-gray-900">
            {cancelTarget?.customer?.firstName
              ? `${cancelTarget.customer.firstName} ${cancelTarget.customer.lastName ?? ''}`.trim()
              : 'this customer'}
          </span>.
        </p>
        <div className="mt-4">
          <label htmlFor="cancel-reason" className="mb-1 block text-sm font-semibold text-gray-800">
            Cancellation Reason <span className="text-red-500">*</span>
          </label>
          <textarea
            id="cancel-reason"
            rows={3}
            value={cancelReason}
            onChange={(e) => { setCancelReason(e.target.value); setCancelError(null); }}
            className="w-full rounded-md border border-[#9ca3af] bg-white px-3 py-2.5 text-sm text-gray-800 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-text"
            placeholder="Enter the reason for cancellation..."
          />
        </div>
        {cancelError && (
          <p className="mt-2 text-xs text-red-600">{cancelError}</p>
        )}
        <div className="mt-6 flex justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={cancelCancel}>
            Go Back
          </Button>
          <Button type="button" variant="danger" size="sm" onClick={confirmCancel}>
            Cancel Booking
          </Button>
        </div>
      </Modal>
    </div>
  );
}

interface BookingCardProps {
  booking: Booking;
  isOpen: boolean;
  onToggle: () => void;
  onUpdateStatus: (status: Booking['status'], cancellationReason?: string) => void;
  onRequestDelete: () => void;
  onRequestCancel: () => void;
}

function BookingCard({ booking, isOpen, onToggle, onUpdateStatus, onRequestDelete, onRequestCancel }: BookingCardProps): JSX.Element {
  const customer = booking.customer;
  const details = booking.details;
  const price = booking.price;
  const payment = booking.payment;
  const tourTitle = useTourTitle(details?.tourId, details?.tourTitle ?? null);

  return (
    <div
      className={`overflow-hidden rounded-xl border bg-white shadow-sm transition-all ${
        isOpen ? 'border-gray-300 shadow-md' : 'border-gray-200'
      }`}
    >
      <div
        className="flex cursor-pointer flex-wrap items-center gap-3 px-5 py-4"
        onClick={onToggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onToggle(); }}
        aria-label={isOpen ? 'Collapse details' : 'Expand details'}
        aria-expanded={isOpen}
      >
        <div className="flex flex-1 items-center gap-4 min-w-0">
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-text transition-colors"
          >
            {isOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-navy">
                {customer?.firstName ?? '—'} {customer?.lastName ?? ''}
              </h3>
              <span className="text-xs font-normal text-gray-900">·</span>
              <span className="text-xs font-normal text-gray-900">{customer?.email}</span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-3 text-xs text-gray-900">
              <span className="inline-flex items-center gap-1">
                <Tag className="h-3 w-3" />
                {formatType(booking.type)}
              </span>
              {tourTitle && (
                <span className="inline-flex items-center gap-1 font-medium text-navy">
                  · {tourTitle}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {formatDate(booking.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-3"
          onClick={(e) => e.stopPropagation()}
          role="presentation"
        >
          <span className="text-sm font-bold text-navy">
            {price?.amount
              ? `${price.currency ?? 'USD'} ${price.amount.toLocaleString()}`
              : '—'}
          </span>
          <span
            className={`inline-flex items-center rounded-full border-2 bg-white px-3 py-1 text-xs font-semibold capitalize ${statusPillClasses(booking.status)}`}
            role="status"
            aria-label={`Booking status: ${booking.status}`}
          >
            {booking.status}
          </span>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            className="text-red-600 hover:text-red-700"
            onClick={onRequestDelete}
            aria-label="Delete booking"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-gray-200 bg-gray-50 px-5 py-5">
          {tourTitle && (
            <div className="mb-5 rounded-lg border border-yellow/30 bg-yellow/5 px-4 py-3">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-yellow">
                <Tag className="h-3 w-3" />
                Trip Name
              </div>
              <div className="mt-1 text-base font-extrabold text-navy sm:text-lg">
                {tourTitle}
              </div>
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                <User className="h-3.5 w-3.5" />
                Contact Information
              </h4>
              <dl className="space-y-2 text-sm">
                <div className="flex items-start gap-2">
                  <User className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Name</dt>
                    <dd className="font-semibold text-text">
                      {customer?.firstName ?? '—'} {customer?.lastName ?? ''}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Email</dt>
                    <dd className="break-all font-semibold text-text">
                      {customer?.email ?? '—'}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Phone</dt>
                    <dd className="font-semibold text-text">
                      {customer?.phone ?? '—'}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Globe2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Country</dt>
                    <dd className="font-semibold text-text">
                      {customer?.country ?? customer?.address?.country ?? '—'}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPinned className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-normal text-gray-900">City</dt>
                    <dd className="font-semibold text-text">
                      {customer?.city ?? customer?.address?.city ?? '—'}
                    </dd>
                  </div>
                </div>
                {(customer?.address?.street || customer?.address?.zipCode) && (
                  <div className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-900" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-normal text-gray-900">Address</dt>
                      <dd className="font-semibold text-text">
                        {[customer?.address?.street, customer?.address?.zipCode]
                          .filter(Boolean)
                          .join(', ') || '—'}
                      </dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                <Calendar className="h-3.5 w-3.5" />
                Trip Details
              </h4>
              <dl className="space-y-2 text-sm">
                {!tourTitle && details?.tourId && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Trip Name</dt>
                    <dd className="font-semibold text-text">
                      {details.tourId ? 'Loading…' : '—'}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-normal text-gray-900">Service Type</dt>
                  <dd className="font-semibold text-text">{formatType(booking.type)}</dd>
                </div>
                {details?.date && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Service Date</dt>
                    <dd className="font-semibold text-text">
                      {formatDate(details.date)}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-xs font-normal text-gray-900">Booking Date</dt>
                  <dd className="font-semibold text-text">{formatDate(booking.createdAt)}</dd>
                </div>
                {details?.passengers !== undefined && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">
                      {details.passengers === 1 ? 'Traveller' : 'Travellers'}
                    </dt>
                    <dd className="font-semibold text-text">{details.passengers}</dd>
                  </div>
                )}
                {details?.specialRequests && (
                  <div>
                    <dt className="mb-1 text-xs text-gray-900">Special Requests</dt>
                    <dd className="rounded-md border border-gray-200 bg-gray-50 p-2 text-xs text-gray-900">
                      {details.specialRequests}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                <CreditCard className="h-3.5 w-3.5" />
                Payment
              </h4>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-xs font-normal text-gray-900">Total</dt>
                  <dd className="text-lg font-extrabold text-text">
                    {price?.amount
                      ? `${price.currency ?? 'USD'} ${price.amount.toLocaleString()}`
                      : '—'}
                  </dd>
                </div>
                {price?.label && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Pricing</dt>
                    <dd className="font-semibold text-text">{price.label}</dd>
                  </div>
                )}
                {payment?.method && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Method</dt>
                    <dd className="font-semibold text-text capitalize">
                      {payment.method.replace(/_/g, ' ')}
                    </dd>
                  </div>
                )}
                {payment?.status && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Status</dt>
                    <dd>
                      <Badge variant={payment.status === 'paid' ? 'success' : 'secondary'}>
                        {payment.status}
                      </Badge>
                    </dd>
                  </div>
                )}
                {payment?.transactionId && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Transaction ID</dt>
                    <dd className="break-all font-mono text-xs text-text">
                      {payment.transactionId}
                    </dd>
                  </div>
                )}
                {payment?.paidAt && (
                  <div>
                    <dt className="text-xs font-normal text-gray-900">Paid At</dt>
                    <dd className="font-semibold text-text">{formatDate(payment.paidAt)}</dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-gray-200 bg-white p-4">
            <h4 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
              <Tag className="h-3.5 w-3.5" />
              Booking Status
            </h4>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={booking.status === status ? 'primary' : 'outline'}
                  disabled={booking.status === status}
                  onClick={() => status === 'cancelled' ? onRequestCancel() : onUpdateStatus(status)}
                >
                  {status}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
