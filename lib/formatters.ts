/**
 * Display formatters for Yakspirit Adventures platform
 * @module Lib/Formatters
 * @description Specialized formatting functions for domain-specific entities
 * including prices, dates, durations, and booking statuses.
 */

import type { Duration, Price } from '@/types/common';

/**
 * Formats a Price object into a localized currency string with optional label
 * @param price - Price object containing amount and currency
 * @returns Formatted price string (e.g., "Rs. 15,000 per person")
 */
export function formatPrice(price: Price): string {
  const isNpr = price.currency === 'NPR';
  const symbol = isNpr ? 'Rs. ' : '$';
  const locale = isNpr ? 'en-IN' : 'en-US';
  const formatted = Math.round(price.amount).toLocaleString(locale);
  const base = `${symbol}${formatted}`;
  return price.label ? `${base} ${price.label}` : base;
}

/**
 * Converts a Duration object into a human-readable string
 * @param duration - Duration object with value and unit
 * @returns Readable duration (e.g., "3 hours", "2 nights")
 */
export function formatDuration(duration: Duration): string {
  const { value, unit } = duration;
  const singular = unit.replace(/s$/, '');
  const label = value === 1 ? singular : unit;
  return `${value} ${label}`;
}

/**
 * Formats a date value using specified Intl options
 * @param date - Date string or Date object
 * @param options - Intl.DateTimeFormatOptions for custom formatting
 * @returns Formatted date string (e.g., "March 15, 2025")
 */
export function formatDate(
  date: string | Date,
  options?: Intl.DateTimeFormatOptions,
): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return 'Invalid date';

  const defaultOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return d.toLocaleDateString('en-US', options ?? defaultOptions);
}

/**
 * Formats a date as a relative time string (e.g., "2 days ago")
 * @param date - ISO 8601 date string
 * @returns Relative time string
 */
export function formatRelativeTime(date: string): string {
  const now = new Date();
  const target = new Date(date);
  const diffMs = now.getTime() - target.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSeconds < 60) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

/**
 * Formats a passenger count with the word "passenger"/"passengers"
 * @param count - Number of passengers
 * @returns Formatted string (e.g., "3 passengers")
 */
export function formatPassengerCount(count: number): string {
  if (count === 1) return '1 passenger';
  return `${count} passengers`;
}

/**
 * Booking status display configuration
 */
export interface StatusDisplay {
  /** Human-readable status label */
  label: string;
  /** Tailwind CSS color class for the status badge */
  color: string;
}

/**
 * Converts a booking status code into display label and color
 * @param status - Booking status identifier
 * @returns Status display object with label and Tailwind color class
 */
export function formatBookingStatus(status: string): StatusDisplay {
  const map: Record<string, StatusDisplay> = {
    pending: { label: 'Pending', color: 'bg-blue-100 text-blue-800' },
    confirmed: { label: 'Confirmed', color: 'bg-green-100 text-green-800' },
    cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' },
    completed: { label: 'Completed', color: 'bg-blue-100 text-blue-800' },
    refunded: { label: 'Refunded', color: 'bg-gray-100 text-gray-800' },
  };
  return map[status.toLowerCase()] ?? { label: status, color: 'bg-gray-100 text-gray-800' };
}

/**
 * Converts a payment status code into display label and color
 * @param status - Payment status identifier
 * @returns Status display object with label and Tailwind color class
 */
export function formatPaymentStatus(status: string): StatusDisplay {
  const map: Record<string, StatusDisplay> = {
    pending: { label: 'Pending', color: 'bg-blue-100 text-blue-800' },
    paid: { label: 'Paid', color: 'bg-green-100 text-green-800' },
    failed: { label: 'Failed', color: 'bg-red-100 text-red-800' },
    refunded: { label: 'Refunded', color: 'bg-gray-100 text-gray-800' },
  };
  return map[status.toLowerCase()] ?? { label: status, color: 'bg-gray-100 text-gray-800' };
}

/**
 * Formats a number with comma separators
 * @param num - Number to format
 * @returns Comma-formatted number string (e.g., "1,500,000")
 */
export function formatNumber(num: number): string {
  return num.toLocaleString('en-IN');
}

/**
 * Capitalizes the first letter of a string
 * @param str - Input string
 * @returns String with first character uppercased
 */
export function capitalize(str: string): string {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}
