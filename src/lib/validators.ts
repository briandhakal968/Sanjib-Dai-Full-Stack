/**
 * Zod validation schemas for Yakspirit Adventures platform
 * @module Lib/Validators
 * @description Reusable Zod validation schemas with Nepali-context error messages
 * for all forms across the application.
 */

import { z } from 'zod/v4';


// ─── Auth Schemas ────────────────────────────────────────────────────────────

/**
 * Login form validation schema
 * Validates email format and non-empty password
 */
export const loginSchema = z.object({
  email: z
    .string({ message: 'ईमेल ठेगाना आवश्यक छ' })
    .email({ message: 'कृपया मान्य ईमेल ठेगाना प्रविष्ट गर्नुहोस्' }),
  password: z
    .string({ message: 'पासवर्ड आवश्यक छ' })
    .min(1, { message: 'पासवर्ड आवश्यक छ' }),
  rememberMe: z.boolean().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;

// ─── Search Schemas ──────────────────────────────────────────────────────────

/**
 * Helicopter tour search form validation schema
 */
export const helicopterSearchSchema = z.object({
  destination: z.string().optional(),
  duration: z.string().optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  sortBy: z.string().optional(),
});

export type HelicopterSearchInput = z.infer<typeof helicopterSearchSchema>;

// ─── Booking Schemas ─────────────────────────────────────────────────────────

/**
 * Custom booking inquiry form validation schema
 */
export const customBookingSchema = z.object({
  name: z
    .string({ message: 'नाम आवश्यक छ' })
    .min(2, { message: 'नाम कम्तिमा २ अक्षर हुनुपर्छ' }),
  email: z
    .string({ message: 'ईमेल आवश्यक छ' })
    .email({ message: 'कृपया मान्य ईमेल ठेगाना प्रविष्ट गर्नुहोस्' }),
  phone: z
    .string({ message: 'फोन नम्बर आवश्यक छ' })
    .regex(/^\+977-?\d{7,10}$/, {
      message: 'कृपया मान्य नेपाली फोन नम्बर प्रविष्ट गर्नुहोस्',
    }),
  serviceType: z.enum(['helicopter', 'other'], {
    message: 'कृपया सेवा प्रकार चयन गर्नुहोस्',
  }),
  description: z
    .string({ message: 'विवरण आवश्यक छ' })
    .min(10, { message: 'कृपया कम्तिमा १० अक्षरको विवरण प्रविष्ट गर्नुहोस्' })
    .max(2000, { message: 'विवरण २००० अक्षरभन्दा बढी हुन सक्दैन' }),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, { message: 'कृपया मान्य मिति प्रविष्ट गर्नुहोस् (YYYY-MM-DD)' })
    .optional(),
  numberOfGuests: z.coerce.number().int().min(1).max(50).optional(),
});

export type CustomBookingInput = z.infer<typeof customBookingSchema>;

/**
 * Individual passenger detail validation schema
 */
export const passengerDetailSchema = z.object({
  firstName: z
    .string({ message: 'नाम आवश्यक छ' })
    .min(1, { message: 'यात्रुको नाम आवश्यक छ' })
    .max(50),
  lastName: z
    .string({ message: 'थर आवश्यक छ' })
    .min(1, { message: 'यात्रुको थर आवश्यक छ' })
    .max(50),
  email: z.string().email({ message: 'मान्य ईमेल ठेगाना प्रविष्ट गर्नुहोस्' }).optional().or(z.literal('')),
  phone: z.string().regex(/^\+977-?\d{7,10}$/, { message: 'मान्य नेपाली फोन नम्बर प्रविष्ट गर्नुहोस्' }).optional().or(z.literal('')),
  dateOfBirth: z.string().optional(),
  nationality: z.string().optional(),
  passportNumber: z.string().optional(),
  seatPreference: z.enum(['window', 'aisle', 'middle']).optional(),
  mealPreference: z.string().optional(),
  specialAssistance: z.boolean().optional(),
});

export type PassengerDetailInput = z.infer<typeof passengerDetailSchema>;

/**
 * Booking contact information validation schema
 */
export const bookingContactSchema = z.object({
  firstName: z
    .string({ message: 'नाम आवश्यक छ' })
    .min(2, { message: 'नाम कम्तिमा २ अक्षर हुनुपर्छ' }),
  lastName: z
    .string({ message: 'थर आवश्यक छ' })
    .min(1, { message: 'थर आवश्यक छ' }),
  email: z
    .string({ message: 'ईमेल आवश्यक छ' })
    .email({ message: 'कृपया मान्य ईमेल ठेगाना प्रविष्ट गर्नुहोस्' }),
  phone: z
    .string({ message: 'फोन नम्बर आवश्यक छ' })
    .regex(/^\+977-?\d{7,10}$/, {
      message: 'कृपया मान्य नेपाली फोन नम्बर प्रविष्ट गर्नुहोस्',
    }),
  nationality: z.string().optional(),
  address: z
    .object({
      street: z.string().optional(),
      city: z.string().optional(),
      state: z.string().optional(),
      country: z.string().optional(),
      zipCode: z.string().optional(),
    })
    .optional(),
});

export type BookingContactInput = z.infer<typeof bookingContactSchema>;


