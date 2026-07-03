/**
 * Peak Climbing type definitions
 * @module Data/PeakClimbing
 * @description Shared TypeScript type for peak climbing package data.
 * The actual peak climbing tours are loaded from the backend API
 * via `trekService.getAll({ category: 'peak-climbing' })`.
 */

export interface PeakClimbingPackage {
  id: string;
  title: string;
  slug: string;
  region: string;
  durationDays: number;
  priceUsd: number;
  image: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string; activities: string[]; accommodation: string; altitude?: string }[];
  inclusions: string[];
  exclusions: string[];
  maxAltitude: string;
  bestSeason: string;
  groupSize: string;
  routeInfo: { origin: string; destination: string; totalDistance: string; totalFlightTime: string };
  departureInfo: { fixDepartures?: string[]; frequency: string; availableDays: string[]; departureTime: string; meetingPoint: string };
  faqs: { question: string; answer: string }[];
  essentialInfo?: { title: string; items: string[] }[];
}
