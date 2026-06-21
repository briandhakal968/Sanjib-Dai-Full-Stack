/**
 * Peak Climbing packages data and converter.
 * @module Data/PeakClimbing
 * @description Shared peak climbing package data and a converter that
 * transforms a `PeakClimbingPackage` into a `Trek` so it can be used
 * with the shared TourCard component.
 */

import { placeholderImages } from '@/config/demo-images';
import type { Trek } from '@/types/trek';

const now = new Date().toISOString();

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
  departureInfo: { frequency: string; availableDays: string[]; departureTime: string; meetingPoint: string };
  faqs: { question: string; answer: string }[];
  essentialInfo: { title: string; items: string[] }[];
}

export const peakClimbingPackages: PeakClimbingPackage[] = [
  {
    id: 'peak-1',
    title: 'Island Peak Climbing',
    slug: 'island-peak-climbing',
    region: 'Everest',
    durationDays: 18,
    priceUsd: 1850,
    image: placeholderImages.tour,
    shortDescription: "Climb one of Nepal's most popular trekking peaks (6,189 m) with stunning views of Everest, Lhotse, and Ama Dablam.",
    fullDescription:
      "Island Peak (6,189 m), also known as Imja Tse, is one of Nepal's most popular trekking peaks. This adventure combines the classic Everest Base Camp trek with a thrilling summit climb, offering panoramic views of Lhotse, Nuptse, Makalu, and Ama Dablam.",
    highlights: [
      'Scenic flight to Lukla and trek through Sherpa villages',
      'Reach Everest Base Camp and Kala Patthar viewpoint',
      'Summit Island Peak (6,189 m) with glacier climbing',
      'Stunning views of Everest, Lhotse, and Ama Dablam',
      'Professional climbing guide and full support team',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Kathmandu', description: 'Airport pickup, briefing, and gear check.', activities: ['Airport pickup', 'Trip briefing', 'Gear check'], accommodation: 'Hotel in Kathmandu' },
      { day: 2, title: 'Fly to Lukla and trek to Phakding', description: 'Morning flight to Lukla (2,840 m) followed by a gentle trek to Phakding.', activities: ['Flight to Lukla', 'Trek to Phakding'], accommodation: 'Tea house', altitude: '2,610 m' },
      { day: 3, title: 'Namche Bazaar', description: 'Trek to Namche Bazaar, the gateway to Everest.', activities: ['Cross Hillary Suspension Bridge', 'Enter Sagarmatha National Park'], accommodation: 'Tea house', altitude: '3,440 m' },
      { day: 4, title: 'Acclimatization day in Namche', description: 'Hike to Everest View Hotel for acclimatization.', activities: ['Acclimatization hike', 'Views of Everest and Ama Dablam'], accommodation: 'Tea house', altitude: '3,880 m' },
      { day: 5, title: 'Trek to Tengboche', description: 'Trek through rhododendron forests to Tengboche Monastery.', activities: ['Visit Tengboche Monastery', 'Sunset mountain views'], accommodation: 'Tea house', altitude: '3,860 m' },
      { day: 6, title: 'Dingboche', description: 'Descend to Deboche and climb to Dingboche.', activities: ['Trek through Pangboche village', 'Views of Ama Dablam'], accommodation: 'Tea house', altitude: '4,410 m' },
      { day: 7, title: 'Acclimatization in Dingboche', description: 'Hike to Nagarjun Hill for acclimatization.', activities: ['Hike to Nagarjun Hill', 'Panoramic mountain views'], accommodation: 'Tea house', altitude: '5,100 m' },
      { day: 8, title: 'Lobuche', description: 'Trek to Lobuche via Thukla Pass memorials.', activities: ['Cross Thukla Pass', 'Visit memorial chortens'], accommodation: 'Tea house', altitude: '4,940 m' },
      { day: 9, title: 'Everest Base Camp', description: 'Trek to Everest Base Camp and return to Gorak Shep.', activities: ['Reach Everest Base Camp', 'Khumbu Icefall views'], accommodation: 'Tea house', altitude: '5,364 m' },
      { day: 10, title: 'Kala Patthar and Chhukung', description: 'Sunrise hike to Kala Patthar, then descend to Chhukung.', activities: ['Sunrise at Kala Patthar', 'Trek to Chhukung'], accommodation: 'Tea house', altitude: '5,545 m' },
      { day: 11, title: 'Island Peak Base Camp', description: 'Trek to Island Peak Base Camp for climb preparation.', activities: ['Trek to base camp', 'Climbing briefing'], accommodation: 'Tented camp', altitude: '5,087 m' },
      { day: 12, title: 'High Camp', description: 'Short trek to High Camp and final preparations.', activities: ['Trek to High Camp', 'Gear and rope practice'], accommodation: 'Tented camp', altitude: '5,600 m' },
      { day: 13, title: 'Summit Island Peak', description: 'Early morning summit push and return to Chhukung.', activities: ['Summit Island Peak', 'Glacier crossing', 'Descend to Chhukung'], accommodation: 'Tea house', altitude: '6,189 m' },
      { day: 14, title: 'Trek to Tengboche', description: 'Descend through Pangboche to Tengboche.', activities: ['Descend through villages', 'Visit monastery'], accommodation: 'Tea house' },
      { day: 15, title: 'Namche Bazaar', description: 'Trek back to Namche Bazaar.', activities: ['Descend to Namche', 'Rest and explore'], accommodation: 'Tea house' },
      { day: 16, title: 'Lukla', description: 'Final trek to Lukla.', activities: ['Trek to Lukla', 'Farewell dinner'], accommodation: 'Tea house' },
      { day: 17, title: 'Fly to Kathmandu', description: 'Morning flight back to Kathmandu.', activities: ['Flight to Kathmandu', 'Free afternoon'], accommodation: 'Hotel in Kathmandu' },
      { day: 18, title: 'Departure', description: 'Transfer to airport for departure.', activities: ['Airport transfer'], accommodation: '-' },
    ],
    inclusions: [
      'Airport transfers',
      'Kathmandu-Lukla-Kathmandu flights',
      'All meals and accommodation during trek',
      'Climbing permits and national park fees',
      'Professional climbing guide and porters',
      'Group climbing equipment',
      'Emergency first aid and evacuation support',
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal climbing equipment',
      'Tips and personal expenses',
      'Alcoholic and bottled drinks',
    ],
    maxAltitude: '6,189 m',
    bestSeason: 'March-May, September-November',
    groupSize: '2-10 persons',
    routeInfo: { origin: 'Lukla', destination: 'Island Peak', totalDistance: 'Approx. 125 km', totalFlightTime: '35 min each way' },
    departureInfo: { frequency: 'Fixed departures', availableDays: ['Monday', 'Thursday'], departureTime: 'Early morning', meetingPoint: 'Kathmandu hotel' },
    faqs: [
      { question: 'How technical is Island Peak?', answer: 'Moderate. It requires basic mountaineering skills like using crampons and a rope on steep snow sections.' },
      { question: 'Do I need prior climbing experience?', answer: 'Some high-altitude trekking experience is recommended, but no technical climbing experience is required.' },
    ],
    essentialInfo: [
      { title: 'Fitness', items: ['Excellent physical condition', 'Previous trekking above 5,000 m recommended'] },
      { title: 'Gear', items: ['Mountaineering boots', 'Crampons and ice axe', 'Harness and helmet'] },
    ],
  },
  {
    id: 'peak-2',
    title: 'Mera Peak Climbing',
    slug: 'mera-peak-climbing',
    region: 'Everest',
    durationDays: 17,
    priceUsd: 1750,
    image: placeholderImages.tour,
    shortDescription: 'Summit Nepal\'s highest trekking peak (6,476 m) with breathtaking views of five 8,000 m peaks.',
    fullDescription:
      "Mera Peak (6,476 m) is the highest of Nepal's permitted trekking peaks and offers a non-technical but high-altitude climb with stunning views of Everest, Lhotse, Makalu, Cho Oyu, and Kangchenjunga.",
    highlights: [
      'Climb Nepal\'s highest permitted trekking peak (6,476 m)',
      'Panoramic views of five 8,000 m peaks: Everest, Lhotse, Makalu, Cho Oyu, Kangchenjunga',
      'Less crowded alternative to Island Peak',
      'Trek through the remote Hinku and Khumbu valleys',
      'Suitable for trekkers with no prior climbing experience',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Kathmandu', description: 'Airport pickup and hotel transfer.', activities: ['Airport pickup'], accommodation: 'Hotel in Kathmandu' },
      { day: 2, title: 'Fly to Lukla and trek to Paiya', description: 'Morning flight to Lukla and start trekking.', activities: ['Flight to Lukla', 'Trek to Paiya'], accommodation: 'Tea house', altitude: '2,730 m' },
      { day: 3, title: 'Trek to Panggom', description: 'Continue through rhododendron forests.', activities: ['Trek to Panggom'], accommodation: 'Tea house', altitude: '2,846 m' },
      { day: 4, title: 'Trek to Ningsow', description: 'Trek through remote villages.', activities: ['Trek to Ningsow'], accommodation: 'Tea house', altitude: '2,863 m' },
      { day: 5, title: 'Trek to Chhatra Khola', description: 'Trek along the Hinku Khola.', activities: ['Trek to Chhatra Khola'], accommodation: 'Tea house', altitude: '2,800 m' },
      { day: 6, title: 'Trek to Kothe', description: 'Reach Kothe at the confluence of Hinku and Sanu Khola.', activities: ['Trek to Kothe'], accommodation: 'Tea house', altitude: '3,600 m' },
      { day: 7, title: 'Trek to Thaknak', description: 'Climb through moraine and yak pastures.', activities: ['Trek to Thaknak'], accommodation: 'Tea house', altitude: '4,350 m' },
      { day: 8, title: 'Trek to Khare', description: 'Trek to the climbing base at Khare.', activities: ['Trek to Khare'], accommodation: 'Tea house', altitude: '4,950 m' },
      { day: 9, title: 'Acclimatization in Khare', description: 'Rest day and ice climbing practice.', activities: ['Acclimatization hike', 'Ice climbing training'], accommodation: 'Tea house', altitude: '4,950 m' },
      { day: 10, title: 'Mera La Pass', description: 'Trek over the Mera La Pass.', activities: ['Cross Mera La Pass'], accommodation: 'Tented camp', altitude: '5,415 m' },
      { day: 11, title: 'High Camp', description: 'Trek to Mera High Camp for summit preparation.', activities: ['Trek to High Camp'], accommodation: 'Tented camp', altitude: '5,800 m' },
      { day: 12, title: 'Summit Mera Peak', description: 'Pre-dawn summit push and return to Khare.', activities: ['Summit Mera Peak', 'Descend to Khare'], accommodation: 'Tea house', altitude: '6,476 m' },
      { day: 13, title: 'Trek to Kothe', description: 'Descend to Kothe.', activities: ['Trek to Kothe'], accommodation: 'Tea house' },
      { day: 14, title: 'Trek to Thuli Kharka', description: 'Continue descent.', activities: ['Trek to Thuli Kharka'], accommodation: 'Tea house' },
      { day: 15, title: 'Trek to Lukla', description: 'Final trek to Lukla.', activities: ['Trek to Lukla'], accommodation: 'Tea house' },
      { day: 16, title: 'Fly to Kathmandu', description: 'Morning flight back to Kathmandu.', activities: ['Flight to Kathmandu'], accommodation: 'Hotel in Kathmandu' },
      { day: 17, title: 'Departure', description: 'Transfer to airport for departure.', activities: ['Airport transfer'], accommodation: '-' },
    ],
    inclusions: [
      'Airport transfers',
      'Kathmandu-Lukla-Kathmandu flights',
      'All meals and accommodation during trek',
      'Climbing permits',
      'Professional climbing guide and porters',
      'Group climbing equipment',
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal climbing equipment',
      'Tips and personal expenses',
    ],
    maxAltitude: '6,476 m',
    bestSeason: 'March-May, September-November',
    groupSize: '2-10 persons',
    routeInfo: { origin: 'Lukla', destination: 'Mera Peak', totalDistance: 'Approx. 90 km', totalFlightTime: '35 min each way' },
    departureInfo: { frequency: 'Fixed departures', availableDays: ['Tuesday', 'Friday'], departureTime: 'Early morning', meetingPoint: 'Kathmandu hotel' },
    faqs: [
      { question: 'Is Mera Peak harder than Island Peak?', answer: 'Mera Peak is higher but technically easier. The main challenge is the altitude, not the technical climbing.' },
      { question: 'Can beginners climb Mera Peak?', answer: 'Yes, Mera Peak is suitable for fit trekkers with no prior climbing experience, though proper acclimatization is essential.' },
    ],
    essentialInfo: [
      { title: 'Fitness', items: ['Excellent physical condition', 'Ability to walk 6-8 hours per day'] },
      { title: 'Gear', items: ['Mountaineering boots', 'Crampons and ice axe', 'Down jacket', 'Sleeping bag rated to -20°C'] },
    ],
  },
  {
    id: 'peak-3',
    title: 'Lobuche East Peak Climbing',
    slug: 'lobuche-east-peak-climbing',
    region: 'Everest',
    durationDays: 16,
    priceUsd: 1950,
    image: placeholderImages.tour,
    shortDescription: 'A challenging yet rewarding climb of Lobuche East (6,119 m) with views of Everest, Lhotse, and Ama Dablam.',
    fullDescription:
      "Lobuche East (6,119 m) is one of the more technical peaks in the Khumbu region. This climb rewards adventurers with dramatic summit views of Everest, Lhotse, Nuptse, and Ama Dablam, combined with the classic EBC trek.",
    highlights: [
      'Climb the technical Lobuche East Peak (6,119 m)',
      'Combine with the classic Everest Base Camp trek',
      'Sunrise views from Kala Patthar',
      'Panoramic views of Everest, Lhotse, and Ama Dablam',
      'Steep rock and ice climbing sections for experienced trekkers',
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Kathmandu', description: 'Airport pickup and briefing.', activities: ['Airport pickup', 'Briefing'], accommodation: 'Hotel in Kathmandu' },
      { day: 2, title: 'Fly to Lukla and trek to Phakding', description: 'Flight to Lukla and easy trek to Phakding.', activities: ['Flight', 'Trek to Phakding'], accommodation: 'Tea house', altitude: '2,610 m' },
      { day: 3, title: 'Namche Bazaar', description: 'Trek to Namche Bazaar.', activities: ['Trek to Namche'], accommodation: 'Tea house', altitude: '3,440 m' },
      { day: 4, title: 'Acclimatization in Namche', description: 'Hike to Everest View Hotel.', activities: ['Acclimatization hike'], accommodation: 'Tea house', altitude: '3,880 m' },
      { day: 5, title: 'Trek to Tengboche', description: 'Trek to Tengboche Monastery.', activities: ['Trek to Tengboche'], accommodation: 'Tea house', altitude: '3,860 m' },
      { day: 6, title: 'Dingboche', description: 'Trek to Dingboche.', activities: ['Trek to Dingboche'], accommodation: 'Tea house', altitude: '4,410 m' },
      { day: 7, title: 'Acclimatization in Dingboche', description: 'Acclimatization hike.', activities: ['Acclimatization hike'], accommodation: 'Tea house', altitude: '5,100 m' },
      { day: 8, title: 'Lobuche', description: 'Trek to Lobuche.', activities: ['Trek to Lobuche'], accommodation: 'Tea house', altitude: '4,940 m' },
      { day: 9, title: 'Everest Base Camp', description: 'Trek to EBC and return to Gorak Shep.', activities: ['Reach EBC'], accommodation: 'Tea house', altitude: '5,364 m' },
      { day: 10, title: 'Kala Patthar and Lobuche Base Camp', description: 'Sunrise at Kala Patthar, then trek to Lobuche Base Camp.', activities: ['Kala Patthar sunrise', 'Trek to base camp'], accommodation: 'Tented camp', altitude: '5,545 m' },
      { day: 11, title: 'Summit Lobuche East', description: 'Early summit push and return to Pheriche.', activities: ['Summit Lobuche East', 'Descend to Pheriche'], accommodation: 'Tea house', altitude: '6,119 m' },
      { day: 12, title: 'Namche Bazaar', description: 'Descend to Namche Bazaar.', activities: ['Descend to Namche'], accommodation: 'Tea house' },
      { day: 13, title: 'Lukla', description: 'Trek back to Lukla.', activities: ['Trek to Lukla'], accommodation: 'Tea house' },
      { day: 14, title: 'Fly to Kathmandu', description: 'Flight to Kathmandu.', activities: ['Flight to Kathmandu'], accommodation: 'Hotel in Kathmandu' },
      { day: 15, title: 'Free day in Kathmandu', description: 'Rest and explore.', activities: ['Leisure day'], accommodation: 'Hotel in Kathmandu' },
      { day: 16, title: 'Departure', description: 'Airport transfer.', activities: ['Airport transfer'], accommodation: '-' },
    ],
    inclusions: [
      'Airport transfers',
      'Kathmandu-Lukla-Kathmandu flights',
      'All meals and accommodation during trek',
      'Climbing permits and national park fees',
      'Professional climbing guide and porters',
      'Group climbing equipment',
      'Emergency first aid and evacuation support',
    ],
    exclusions: [
      'International flights',
      'Travel insurance',
      'Personal climbing equipment',
      'Tips and personal expenses',
      'Alcoholic and bottled drinks',
    ],
    maxAltitude: '6,119 m',
    bestSeason: 'March-May, September-November',
    groupSize: '2-8 persons',
    routeInfo: { origin: 'Lukla', destination: 'Lobuche East', totalDistance: 'Approx. 110 km', totalFlightTime: '35 min each way' },
    departureInfo: { frequency: 'Fixed departures', availableDays: ['Monday', 'Thursday'], departureTime: 'Early morning', meetingPoint: 'Kathmandu hotel' },
    faqs: [
      { question: 'How technical is Lobuche East?', answer: 'Lobuche East is more technical than Island Peak, with steep rock and ice sections requiring rope work and crampon skills.' },
      { question: 'Can beginners climb Lobuche?', answer: 'This climb is best suited for trekkers with prior high-altitude experience and basic mountaineering skills.' },
    ],
    essentialInfo: [
      { title: 'Fitness', items: ['Excellent physical condition', 'Previous trekking above 5,000 m recommended'] },
      { title: 'Gear', items: ['Mountaineering boots', 'Crampons and ice axe', 'Harness and helmet'] },
    ],
  },
];

/** Convert a PeakClimbingPackage to a Trek so it can be used with the shared TourCard. */
export function peakClimbingToTrek(pkg: PeakClimbingPackage): Trek {
  return {
    id: pkg.id,
    title: pkg.title,
    slug: pkg.slug,
    overview: pkg.fullDescription,
    highlights: pkg.highlights,
    itinerary: pkg.itinerary,
    inclusions: pkg.inclusions,
    exclusions: pkg.exclusions,
    gallery: [
      { type: 'image', url: pkg.image, alt: `${pkg.title} - Hero` },
      { type: 'image', url: placeholderImages.destination, alt: `${pkg.title} - View 2` },
      { type: 'image', url: placeholderImages.tour, alt: `${pkg.title} - View 3` },
      { type: 'image', url: placeholderImages.destination, alt: `${pkg.title} - View 4` },
    ],
    video: undefined,
    faqs: pkg.faqs,
    essentialInfo: pkg.essentialInfo,
    essentialInfoNote: undefined,
    routeInfo: pkg.routeInfo,
    duration: { value: pkg.durationDays, unit: 'days' },
    departureInfo: pkg.departureInfo,
    price: { amount: pkg.priceUsd, currency: 'USD', label: 'per person' },
    discountPercent: 0,
    maxAltitude: pkg.maxAltitude,
    bestSeason: pkg.bestSeason,
    groupSize: pkg.groupSize,
    region: pkg.region,
    isPopular: false,
    status: 'active',
    createdAt: now,
    updatedAt: now,
  };
}

export function getPeakClimbingPackage(slug: string): PeakClimbingPackage | undefined {
  return peakClimbingPackages.find((p) => p.slug === slug);
}
