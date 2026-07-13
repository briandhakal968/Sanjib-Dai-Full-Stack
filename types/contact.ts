/**
 * Contact form submission type definitions
 * @module Types/Contact
 * @description Interface for contact form submissions on the public site
 * and corresponding records shown in the admin panel.
 */

import type { BaseEntity } from './common';

/** Contact form submission as managed in the admin panel. */
export interface ContactSubmission extends BaseEntity {
  /** Full name of the sender */
  name: string;
  /** Sender's email address */
  email: string;
  /** Sender's phone number (optional) */
  phone: string;
  /** Sender's country (optional) */
  country: string;
  /** Sender's city (optional) */
  city: string;
  /** Message subject line */
  subject: string;
  /** Message body */
  message: string;
  /** IP address of the sender */
  ipAddress?: string | null;
  /** User agent string of the sender */
  userAgent?: string | null;
  /** Timestamp when the admin opened the submission */
  readAt?: string | null;
}
