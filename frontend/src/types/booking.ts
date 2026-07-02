/**
 * Booking type definitions
 * @module Types/Booking
 * @description Interfaces for bookings, customer info, payment info across all service types
 */

import type {
  Address,
  BookingStatus,
  PaymentMethod,
  PaymentStatus,
  Price,
} from './common';

export { BookingStatus } from './common';

/** Classification of bookable service types */
export enum BookingType {
  TREKKING = 'trekking',
  PEAK_CLIMBING = 'peak-climbing',
  MOUNTAIN_BIKING = 'mountain-biking',
  SEAT_SHARING = 'seat_sharing',
  CUSTOM = 'custom',
}

/** Customer personal and contact details */
export interface CustomerInfo {
  /** Customer's first/given name */
  firstName: string;
  /** Customer's last/family name */
  lastName: string;
  /** Customer email address */
  email: string;
  /** Customer phone number with country code */
  phone: string;
  /** Customer nationality */
  nationality?: string;
  /** Customer country (top-level) */
  country?: string;
  /** Customer city (top-level) */
  city?: string;
  /** Customer physical address */
  address?: Address;
}

/** Service-specific booking details */
export interface BookingDetails {
  /** Tour ID this booking is for (Trekking/Peak Climbing/Mountain Biking tours) */
  tourId?: string;
  /** Tour title — captured at booking time so the admin can always show the actual name */
  tourTitle?: string;
  /** Tour slug — captured at booking time for linking */
  tourSlug?: string;
  /** Number of passengers/guests */
  passengers?: number;
  /** Any special requests or accommodations */
  specialRequests?: string;
  /** ISO 8601 booking/service date */
  date: string;
  /** Service time in HH:mm format */
  time?: string;
}

/** Payment transaction information */
export interface PaymentInfo {
  /** Payment gateway used */
  method: PaymentMethod;
  /** Payment transaction status */
  status: PaymentStatus;
  /** Gateway transaction reference ID */
  transactionId?: string;
  /** ISO 8601 payment timestamp */
  paidAt?: string;
  /** URL to payment receipt */
  receiptUrl?: string;
}

/** Complete booking record across all service types */
export interface Booking {
  /** Unique booking identifier */
  id: string;
  /** Human-readable reference code */
  referenceCode?: string;
  /** Service type classification */
  type: BookingType;
  /** Booking lifecycle status */
  status: BookingStatus;
  /** Customer information */
  customer: CustomerInfo;
  /** Service-specific booking details */
  details: BookingDetails;
  /** Total price breakdown */
  price: Price;
  /** Payment information */
  payment: PaymentInfo;
  /** ISO 8601 booking creation timestamp */
  createdAt: string;
  /** ISO 8601 last update timestamp */
  updatedAt: string;
}

/** Booking confirmation response after successful creation */
export interface BookingConfirmation {
  /** The complete booking record */
  booking: Booking;
  /** Unique alphanumeric reference code */
  referenceCode: string;
  /** URL to QR code data (optional) */
  qrCode?: string;
  /** Post-booking instructions for the customer */
  instructions: string[];
}
