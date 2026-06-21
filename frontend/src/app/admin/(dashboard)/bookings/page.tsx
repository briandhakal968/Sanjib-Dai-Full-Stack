/**
 * --------------------------------------------------------------------------
 * File Name: page.tsx
 * Description: Admin bookings list page.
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
import type { Booking } from '@/types/booking';
import { BookingStatus } from '@/types/booking';

const statusOptions: Booking['status'][] = [
  BookingStatus.PENDING,
  BookingStatus.CONFIRMED,
  BookingStatus.CANCELLED,
  BookingStatus.COMPLETED,
];

export default function AdminBookingsPage(): JSX.Element {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadBookings(): Promise<void> {
      try {
        setLoading(true);
        const response = await adminService.getBookings({ search });
        if (!cancelled) {
          setBookings(response.data?.data ?? []);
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
  }, [search]);

  async function updateStatus(id: string, status: Booking['status']): Promise<void> {
    try {
      const response = await adminService.updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b.id === id ? response.data : b)));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to update booking.');
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-navy-900">Bookings</h1>

      <div className="max-w-sm">
        <Input
          placeholder="Search bookings..."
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
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Reference</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {bookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-navy-900">{booking.referenceCode}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">{booking.type}</td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                    {booking.customer.firstName} {booking.customer.lastName}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-sm">
                    <Badge variant={booking.status === 'confirmed' ? 'success' : booking.status === 'cancelled' ? 'danger' : 'secondary'}>
                      {booking.status}
                    </Badge>
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-right text-sm">
                    {statusOptions.map((status) => (
                      <Button
                        key={status}
                        size="sm"
                        variant="ghost"
                        disabled={booking.status === status}
                        onClick={() => updateStatus(booking.id, status)}
                      >
                        {status}
                      </Button>
                    ))}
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
