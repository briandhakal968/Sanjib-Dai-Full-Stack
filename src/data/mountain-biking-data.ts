/**
 * Mountain Biking type definitions
 * @module Data/MountainBiking
 * @description Shared TypeScript type for mountain biking package data.
 * The actual mountain biking tours are loaded from the backend API
 * via `trekService.getAll({ category: 'mountain-biking' })`.
 */

export interface MountainBikingPackage {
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
