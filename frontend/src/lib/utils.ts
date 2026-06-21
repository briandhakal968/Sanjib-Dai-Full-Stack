/**
 * Utility functions for Yakspirit Adventures platform
 * @module Lib/Utils
 * @description Reusable helper functions used across the application for formatting,
 * validation, string manipulation, and performance optimization.
 */

import type { Duration } from '@/types/common';

/**
 * Formats a numeric amount as a localized currency string
 * @param amount - Numeric value to format (e.g., 15000)
 * @param currency - ISO 4217 currency code (defaults to 'NPR')
 * @returns Formatted currency string (e.g., "Rs. 15,000")
 */
export function formatPrice(amount: number, currency: string = 'NPR'): string {
  const symbol = currency === 'NPR' ? 'Rs. ' : '$';
  const formatted = Math.round(amount).toLocaleString('en-IN');
  return `${symbol}${formatted}`;
}

/**
 * Formats an ISO date string into a human-readable format
 * @param date - ISO 8601 date string
 * @param format - Output format ('long', 'short', 'full') (defaults to 'long')
 * @returns Formatted date string (e.g., "March 15, 2025")
 */
export function formatDate(date: string, format: 'long' | 'short' | 'full' = 'long'): string {
  const d = new Date(date);
  if (isNaN(d.getTime())) return 'Invalid date';

  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: format === 'short' ? 'short' : 'long',
    day: 'numeric',
    ...(format === 'full' && { weekday: 'long' }),
  };
  return d.toLocaleDateString('en-US', options);
}

/**
 * Formats a time string (HH:mm) into a 12-hour display format
 * @param time - Time string in HH:mm format (e.g., "14:30")
 * @returns Formatted time (e.g., "2:30 PM")
 */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  if (isNaN(hours) || isNaN(minutes)) return 'Invalid time';

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHour = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  const paddedMinutes = minutes.toString().padStart(2, '0');
  return `${displayHour}:${paddedMinutes} ${period}`;
}

/**
 * Converts a Duration object into a readable string
 * @param duration - Duration object with value and unit
 * @returns Readable duration string (e.g., "3 hours", "2 days")
 */
export function formatDuration(duration: Duration): string {
  const { value, unit } = duration;
  const label = value === 1 ? unit.replace(/s$/, '') : unit;
  return `${value} ${label}`;
}

/**
 * Converts a text string into a URL-friendly slug
 * @param text - Input text to slugify
 * @returns Lowercase hyphenated slug (e.g., "Everest Base Camp" -> "everest-base-camp")
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Truncates text to a specified length with ellipsis
 * @param text - Input string to truncate
 * @param length - Maximum character count before truncation
 * @returns Truncated string with ellipsis if shortened
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return `${text.slice(0, length).trimEnd()}...`;
}

/**
 * Generates a unique booking reference code
 * @returns 10-character alphanumeric uppercase reference string
 */
export function generateReference(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Extracts initials from a full name
 * @param name - Full name string
 * @returns Uppercase initials (e.g., "John Doe" -> "JD")
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

/**
 * Returns the correct plural form of a word based on count
 * @param count - Number of items
 * @param singular - Singular form of the word
 * @param plural - Optional plural form (defaults to singular + 's')
 * @returns Properly pluralized word (e.g., pluralize(1, "passenger") -> "passenger")
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  if (count === 1) return singular;
  return plural ?? `${singular}s`;
}

/**
 * Creates a debounced version of a function
 * @param fn - Function to debounce
 * @param ms - Debounce delay in milliseconds
 * @returns Debounced function that delays invocation
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  ms: number,
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>): void => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      fn(...args);
    }, ms);
  };
}

/**
 * Formats a phone number into a readable format
 * @param phone - Raw phone number string (e.g., "+977-1-4XXXXXX")
 * @returns Formatted phone string
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('+977')) {
    const parts = cleaned.slice(4);
    if (parts.length === 10) {
      return `+977-${parts.slice(0, 1)}-${parts.slice(1, 4)}-${parts.slice(4)}`;
    }
  }
  return phone;
}

/**
 * Safely extracts a human-readable error message from an unknown error value
 * @param error - Caught error of unknown type
 * @returns Human-readable error message string
 */
export function parseError(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  if (error !== null && typeof error === 'object') {
    const obj = error as Record<string, unknown>;
    if (typeof obj.message === 'string') return obj.message;
    if (typeof obj.error === 'string') return obj.error;
  }
  return 'An unexpected error occurred. Please try again.';
}
