/**
 * Tour type definitions
 * @module Types/Tour
 * @description Interfaces for Trekking packages, itineraries, and search parameters
 */

import type { BaseEntity, Duration, MediaItem, Price } from './common';

/** Frequently asked question entry */
export interface FAQ {
  /** Question text */
  question: string;
  /** Detailed answer */
  answer: string;
}

/** Single day itinerary entry for a Trekking */
export interface ItineraryDay {
  /** Day number within the itinerary sequence */
  day: number;
  /** Title or destination for the day */
  title: string;
  /** Detailed description of the day's activities */
  description: string;
  /** Optional image for this day (URL) */
  image?: string;
  /** List of planned activities */
  activities: string[];
  /** Trail time / walking duration for the day */
  trailTime?: string;
  /** Sleeping altitude for the day */
  sleepingAltitude?: string;
  /** Meal plan for the day */
  meal?: string;
  /** Accommodation details (hotel name, type) */
  accommodation?: string;
}

/** Route information for Trekkings */
export interface RouteInfo {
  /** Departure location name */
  origin: string;
  /** Arrival location name */
  destination: string;
  /** Intermediate stops along the route */
  stops?: string[];
  /** Total distance of the route */
  totalDistance: string;
  /** Total flight time duration */
  totalFlightTime: string;
}

/**
 * Sub-category for parent categories that group several child types.
 * Currently only `tibet` uses sub-categories.
 */
export type TourSubCategory = 'tibet-trip' | 'tibet-mountain-biking';

/** Departure logistics information */
export interface DepartureInfo {
  /** How often the tour departs */
  frequency: string;
  /** Days of the week this tour operates */
  availableDays: string[];
  /** Scheduled departure time */
  departureTime: string;
  /** Estimated return time */
  returnTime?: string;
  /** Designated meeting point location */
  meetingPoint: string;
  /** Specific upcoming departure dates (ISO yyyy-mm-dd) */
  fixDepartures?: string[];
}

/** Full Trekking entity */
export interface Trek extends BaseEntity {
  /** Display title of the tour */
  title: string;
  /** URL-friendly slug derived from title */
  slug: string;
  /** Brief summary of the tour experience */
  overview: string;
  /** Key highlights and selling points */
  highlights: string[];
  /** Day-by-day itinerary breakdown */
  itinerary: ItineraryDay[];
  /** Items included in the tour package */
  inclusions: string[];
  /** Items excluded from the tour package */
  exclusions: string[];
  /** Tour gallery media assets */
  gallery: MediaItem[];
  /** Route map image URL */
  routeMapImage?: string;
  /** Altitude chart image URL */
  altitudeChartImage?: string;
  /** Promotional video URL */
  video?: string;
  /** Frequently asked questions */
  faqs: FAQ[];
  /** Route information */
  routeInfo: RouteInfo;
  /** Total tour duration */
  duration: Duration;
  /** Departure logistics */
  departureInfo: DepartureInfo;
  /** Tour pricing details */
  price: Price;
  /** Optional discount percentage applied to base price */
  discountPercent?: number;
  /** Maximum altitude reached during the tour */
  maxAltitude: string;
  /** Recommended travel season */
  bestSeason: string;
  /** Group size range (e.g., "2-6 persons") */
  groupSize: string;
  /** Geographic region / area of the tour */
  region?: string;
  /** Tour category: trekking, peak-climbing, mountain-biking, wellness-journey, fast-packing-trips, heli-tours, tibet */
  category: 'trekking' | 'peak-climbing' | 'mountain-biking' | 'wellness-journey' | 'fast-packing-trips' | 'heli-tours' | 'tibet';
  /** Sub-category — only set for parent categories that group several child types (e.g. tibet). */
  subCategory?: TourSubCategory;
  /** Difficulty grade of the trip */
  tripGrade: string;
  /** Country where the tour takes place */
  country: string;
  /** Main activities included in the tour (deprecated — no longer shown in UI) */
  activities?: string;
  /** Whether this tour is featured/popular */
  isPopular: boolean;
  /** Tour availability status */
  status: 'active' | 'inactive';
}

/** Search parameters for filtering Trekkings */
export interface TrekSearchParams {
  /** Destination or route filter */
  destination?: string;
  /** Duration filter (e.g., "1-day", "3-days") */
  duration?: string;
  /** Price range as [min, max] */
  priceRange?: [number, number];
  /** Field to sort results by */
  sortBy?: string;
  /** Free-text search query */
  search?: string;
  /** Minimum price filter */
  minPrice?: number;
  /** Maximum price filter */
  maxPrice?: number;
  /** Region filter (single value or array) */
  region?: string | string[];
  /** Limit number of results per page */
  limit?: number;
  /** Page number for pagination */
  page?: number;
  /** Filter by popular tours */
  isPopular?: boolean;
  /** Filter by tour category (e.g. trekking, peak-climbing, mountain-biking, wellness-journey, fast-packing-trips, heli-tours, tibet) */
  category?: 'trekking' | 'peak-climbing' | 'mountain-biking' | 'wellness-journey' | 'fast-packing-trips' | 'heli-tours' | 'tibet';
  /** Filter by sub-category (e.g. tibet-trip, tibet-mountain-biking) */
  subCategory?: TourSubCategory;
}

/** Paginated list response for Trekkings */
export interface TrekListResponse {
  /** Array of Trekking items */
  tours: Trek[];
  /** Pagination metadata */
  meta: import('./common').PaginationMeta;
}

/** Aircraft specifications used for fleet showcase */
export interface Aircraft {
  /** Unique aircraft identifier */
  id: string;
  /** Aircraft model name */
  model: string;
  /** Aircraft manufacturer */
  manufacturer: string;
  /** Passenger capacity */
  capacity: number;
  /** Maximum flight range */
  range: string;
  /** Cruising speed */
  speed: string;
  /** Available amenities */
  amenities: string[];
  /** Aircraft media assets */
  images: MediaItem[];
  /** Key features */
  features: string[];
}
