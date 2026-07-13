/**
 * Common type definitions for Yakspirit Adventures platform
 * @module Types/Common
 * @description Shared interfaces, enums, and utility types used across the entire application
 */

/** Pagination metadata for list responses */
export interface PaginationMeta {
  /** Current page number (1-indexed) */
  page: number;
  /** Number of items per page */
  limit: number;
  /** Total number of items across all pages */
  total: number;
  /** Total number of pages */
  totalPages: number;
}

/** Standardized API response wrapper */
export interface ApiResponse<T> {
  /** Whether the request was successful */
  success: boolean;
  /** Human-readable response message */
  message: string;
  /** Response payload */
  data: T;
  /** Pagination information (present for list endpoints) */
  meta?: PaginationMeta;
}

/** Standardized API error structure */
export interface ApiError {
  /** Machine-readable error code */
  code: string;
  /** Human-readable error message */
  message: string;
  /** Field-level validation errors keyed by field name */
  errors?: Record<string, string[]>;
}

/** Base entity fields for all database models */
export interface BaseEntity {
  /** Unique identifier (UUID) */
  id: string;
  /** ISO 8601 creation timestamp */
  createdAt: string;
  /** ISO 8601 last update timestamp */
  updatedAt: string;
}

/** Physical address structure */
export interface Address {
  /** Street address including house/building number */
  street: string;
  /** City or municipality */
  city: string;
  /** State or province */
  state: string;
  /** Country name */
  country: string;
  /** Postal/ZIP code */
  zipCode: string;
}

/** Contact information structure */
export interface ContactInfo {
  /** Primary phone number with country code */
  phone: string;
  /** Mobile phone number with country code */
  mobile?: string;
  /** Primary email address */
  email: string;
  /** WhatsApp number with country code */
  whatsapp?: string;
  /** Website URL */
  website?: string;
}

/** Media asset reference */
export interface MediaItem {
  /** URL to the media asset */
  url: string;
  /** Accessible alt text for screen readers */
  alt: string;
  /** Optional caption displayed below media */
  caption?: string;
  /** Media type classification */
  type: 'image' | 'video';
}

/** Monetary value with currency */
export interface Price {
  /** Numeric amount in the smallest currency unit (e.g., cents) */
  amount: number;
  /** ISO 4217 currency code (e.g., NPR, USD) */
  currency: string;
  /** Optional display label (e.g., "per person", "total") */
  label?: string;
}

/** Time duration */
export interface Duration {
  /** Numeric duration value */
  value: number;
  /** Unit of time measurement */
  unit: 'minutes' | 'hours' | 'days' | 'nights';
}

/** Inclusive date range */
export interface DateRange {
  /** ISO 8601 start date */
  startDate: string;
  /** ISO 8601 end date */
  endDate: string;
}

/** Geographic coordinates */
export interface Coordinates {
  /** Latitude in decimal degrees */
  lat: number;
  /** Longitude in decimal degrees */
  lng: number;
}

/** Sort configuration option */
export interface SortOption {
  /** Human-readable sort label */
  label: string;
  /** Sort value passed to API */
  value: string;
}

/** Select input option */
export interface SelectOption {
  /** Display label */
  label: string;
  /** Option value */
  value: string;
  /** Whether the option is disabled */
  disabled?: boolean;
}

/** Possible states of a booking lifecycle */
export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed',
  REFUNDED = 'refunded',
}

/** Possible states of a payment transaction */
export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

/** Supported payment gateway providers */
export enum PaymentMethod {
  STRIPE = 'stripe',
  ESEWA = 'esewa',
  KHALTI = 'khalti',
  CONNECT_IPS = 'connect_ips',
  BANK_TRANSFER = 'bank_transfer',
}
