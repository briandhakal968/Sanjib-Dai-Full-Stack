/**
 * Booking flow state management store using Zustand
 * @module Store/BookingStore
 */

import { create } from 'zustand';
import type { Trek } from '@/types/trek';
import type { Booking, BookingDetails } from '@/types/booking';
import { bookingService } from '@/services/endpoints/booking';
import { errorHandler } from '@/services/error-handler';

/** Enumeration of steps in the multi-step booking flow */
export enum BookingStep {
  /** Initial service selection */
  SERVICE_SELECTION = 'service_selection',
  /** Tour/flight details and selection */
  DETAILS = 'details',
  /** Customer information form */
  CUSTOMER_INFO = 'customer_info',
  /** Review and confirm the booking */
  REVIEW = 'review',
  /** Payment processing */
  PAYMENT = 'payment',
  /** Booking confirmation screen */
  CONFIRMATION = 'confirmation',
}

/** Generic key-value record for multi-step form data */
export interface BookingFormData {
  [key: string]: unknown;
}

/** Interface defining the booking slice of the global state */
export interface BookingState {
  /** The booking currently being created, or null */
  currentBooking: Booking | null;
  /** Paginated list of past user bookings */
  bookingHistory: Booking[];
  /** Selected Trekking in the booking flow */
  selectedTour: Trek | null;
  /** Current step in the multi-step booking wizard */
  bookingStep: BookingStep;
  /** Accumulated form data collected across booking steps */
  formData: BookingFormData;
  /** Whether an async booking operation is in progress */
  isLoading: boolean;
  /** Human-readable error message from the last failed operation */
  error: string | null;
}

/** Interface defining all actions available on the booking store */
export interface BookingActions {
  /**
   * Advances or jumps to a specific step in the booking flow.
   * @param step - The target booking step
   */
  setBookingStep: (step: BookingStep) => void;

  /**
   * Merges partial form data into the accumulated booking form state.
   * @param data - Key-value pairs to merge into form data
   */
  setFormData: (data: BookingFormData) => void;

  /**
   * Selects a Trekking for booking and advances to the details step.
   * @param tour - The Trekking to select
   */
  setSelectedTour: (tour: Trek) => void;

  /**
   * Submits the current booking to the API and transitions to the confirmation step.
   */
  submitBooking: () => Promise<void>;

  /**
   * Resets the booking flow to its initial state (clears selections, form data, step).
   */
  clearBooking: () => void;

  /**
   * Fetches the authenticated user's booking history from the server.
   */
  fetchBookingHistory: () => Promise<void>;
}

/** Combined type for the booking store */
export type BookingStore = BookingState & BookingActions;

/** Initial state factory for the booking store */
const initialBookingState: BookingState = {
  currentBooking: null,
  bookingHistory: [],
  selectedTour: null,
  bookingStep: BookingStep.SERVICE_SELECTION,
  formData: {},
  isLoading: false,
  error: null,
};

/**
 * Creates the Zustand booking store.
 * Manages the multi-step booking wizard state, including service selection,
 * form data accumulation, and submission lifecycle.
 */
export const useBookingStore = create<BookingStore>()((set, get) => ({
  // ── Initial State ────────────────────────────────────────────────
  ...initialBookingState,

  // ── Actions ──────────────────────────────────────────────────────

  /**
   * Sets the current step in the booking flow wizard.
   */
  setBookingStep: (step: BookingStep): void => {
    set({ bookingStep: step });
  },

  /**
   * Merges provided data into the accumulated booking form state.
   */
  setFormData: (data: BookingFormData): void => {
    const current = get().formData;
    set({ formData: { ...current, ...data } });
  },

  /**
   * Selects a Trekking and resets other service selections.
   */
  setSelectedTour: (tour: Trek): void => {
    set({
      selectedTour: tour,
      bookingStep: BookingStep.DETAILS,
    });
  },



  /**
   * Submits the accumulated booking data to the API.
   * On success transitions to the CONFIRMATION step and stores the booking result.
   */
  submitBooking: async (): Promise<void> => {
    set({ isLoading: true, error: null });
    try {
      const { formData } = get();
      const details: BookingDetails = {
        date: (formData.date as string) ?? new Date().toISOString(),
        tourId: formData.tourId as string | undefined,
        passengers: formData.passengers as number | undefined,
        specialRequests: formData.specialRequests as string | undefined,
        time: formData.time as string | undefined,
      };
      const response = await bookingService.submitCustomBooking({
        details,
        email: (formData.email as string) ?? '',
        phone: (formData.phone as string) ?? '',
        name: (formData.name as string) ?? '',
      });
      set({
        currentBooking: response.data.booking,
        bookingStep: BookingStep.CONFIRMATION,
        isLoading: false,
        error: null,
      });
    } catch (error: unknown) {
      set({
        isLoading: false,
        error: errorHandler.getErrorMessage(error),
      });
      throw error;
    }
  },

  /**
   * Clears all booking state back to initial values.
   */
  clearBooking: (): void => {
    set({ ...initialBookingState });
  },

  /**
   * Fetches the user's booking history from the API.
   */
  fetchBookingHistory: async (): Promise<void> => {
    set({ isLoading: true, error: null });
    try {
      const response = await bookingService.getBookings();
      set({
        bookingHistory: response.data,
        isLoading: false,
      });
    } catch (error: unknown) {
      set({
        isLoading: false,
        error: errorHandler.getErrorMessage(error),
      });
    }
  },
}));
