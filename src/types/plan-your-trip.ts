/**
 * Plan Your Trip inquiry type definitions
 * @module Types/PlanYourTrip
 * @description Interface for Plan Your Trip form submissions
 */

import type { BaseEntity } from './common';

export type TravelGroup = 'single' | 'group' | 'not-sure';
export type DateType = 'exact' | 'certain' | 'later';
export type AccommodationType = 'basic' | 'luxury' | 'tents' | 'self';
export type BudgetType = 'budget' | 'later';
export type InquiryStatus = 'new' | 'contacted' | 'converted' | 'archived';

/** Plan Your Trip inquiry submitted from the public form */
export interface PlanYourTripInquiry extends BaseEntity {
  /** Travelling style (solo/group/not sure) */
  travelGroup: TravelGroup;
  /** Number of travellers (if group) */
  numberOfPeople: string;
  /** Whether the user has exact dates, certain month, or later */
  dateType: DateType;
  /** Arrival date (if dateType === 'exact') */
  arrivalDate: string;
  /** Departure date (if dateType === 'exact') */
  departureDate: string;
  /** Travel month (if dateType === 'certain') */
  travelMonth: string;
  /** Destination of interest */
  destination: string;
  /** Type of activity (trekking, tour, etc.) */
  activity: string;
  /** Optional add-on packages */
  packages: string[];
  /** Preferred accommodation type */
  accommodation: AccommodationType;
  /** Budget preference (specific or decide later) */
  budgetType: BudgetType;
  /** Minimum budget per person */
  minBudget: number;
  /** Maximum budget per person */
  maxBudget: number;
  /** Full name of the inquirer */
  fullName: string;
  /** Country of residence */
  country: string;
  /** Contact email */
  email: string;
  /** Contact phone */
  phone: string;
  /** Additional message */
  message: string;
  /** Inquiry status (admin-managed) */
  status: InquiryStatus;
}
