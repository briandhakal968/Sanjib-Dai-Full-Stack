/**
 * Admin pagination controls
 * @module Components/UI/AdminPagination
 * @description Renders Previous/Next page buttons and a summary of items.
 * Used by all admin list pages (tours, bookings, blog, pages, etc.).
 */

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AdminPaginationProps {
  /** Current page (1-indexed) */
  page: number;
  /** Total number of pages */
  totalPages: number;
  /** Number of items currently being shown on the page */
  itemCount: number;
  /** Total number of items across all pages */
  total: number;
  /** Label for items (e.g. "tours", "inquiries") */
  itemLabel?: string;
  /** Whether the next fetch is loading (disables buttons) */
  loading?: boolean;
  /** Callback when page changes */
  onPageChange: (page: number) => void;
}

export function AdminPagination({
  page,
  totalPages,
  itemCount,
  total,
  itemLabel = 'items',
  loading = false,
  onPageChange,
}: AdminPaginationProps) {
  if (totalPages <= 1) {
    if (total === 0) return null;
    return (
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
        <p className="font-medium text-sm text-gray-900">
          Showing {itemCount} of {total} {itemLabel}
        </p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
      <p className="font-medium text-sm text-gray-900">
        Showing {itemCount} of {total} {itemLabel}
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1 || loading}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </Button>
        <span className="text-sm font-medium text-gray-900">
          Page {page} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages || loading}
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
