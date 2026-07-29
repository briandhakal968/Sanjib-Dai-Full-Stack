'use client';

import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminService, type AdminTourInput } from '@/services/endpoints/admin';
import { revalidateFrontend } from '@/services/revalidate';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TiptapEditor } from '@/components/ui/tiptap-editor';
import {
  Plus, Trash2, Save, ImageIcon, TrendingUp, HelpCircle,
  Clock, Mountain, Users, MapPin, Flag, Check, X, Calendar, ChevronDown, ChevronRight,
  Search, CheckCircle2, XCircle,
} from 'lucide-react';
import { MediaLibraryPicker } from '@/components/admin/media-library-picker';
import type { Trek, ItineraryDay, FAQ as TrekFAQ, RouteInfo, DepartureInfo } from '@/types/trek';
import type { MediaItem } from '@/types/media';
import type { Region } from '@/types/region';
import { cn } from '@/lib/cn';

interface TourFormProps {
  tour?: Trek;
  /** Fixed category for this form (set by the parent page that links to the form). */
  defaultCategory?: Trek['category'];
}

const emptyItineraryDay = (day: number): ItineraryDay => ({
  day,
  title: '',
  description: '',
  activities: [],
  trailTime: '',
  sleepingAltitude: '',
  meal: '',
  accommodation: '',
});

const emptyRouteInfo: RouteInfo = {
  origin: '',
  destination: '',
  totalDistance: '',
  totalFlightTime: '',
};

const emptyDepartureInfo: DepartureInfo = {
  frequency: '',
  availableDays: [],
  departureTime: '',
  returnTime: '',
  meetingPoint: '',
  fixDepartures: [],
};

/** Convert a string to a URL-friendly slug. */
function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Yoast-style SEO analysis - checks keyword presence in various fields.
 */
function analyzeSeo(
  focusKeyword: string,
  title: string,
  slug: string,
  content: string,
  seoDescription: string,
): { checks: Array<{ label: string; passed: boolean }>; score: 'good' | 'ok' | 'bad' } {
  const checks: Array<{ label: string; passed: boolean }> = [];
  const kw = focusKeyword.trim().toLowerCase();

  const noKeyword = !kw;

  const plainContent = content.replace(/<[^>]+>/g, '').toLowerCase();
  const titleLower = title.toLowerCase();
  const slugLower = slug.toLowerCase();
  const descLower = seoDescription.toLowerCase();

  checks.push({
    label: 'Focus keyword appears in the SEO title',
    passed: titleLower.includes(kw),
  });

  checks.push({
    label: 'Focus keyword appears in the URL/slug',
    passed: slugLower.includes(kw.replace(/\s+/g, '-')),
  });

  checks.push({
    label: 'Focus keyword appears in the meta description',
    passed: descLower.includes(kw),
  });

  const firstParagraph = plainContent.split('</p>')[0] ?? plainContent;
  checks.push({
    label: 'Focus keyword appears in the first paragraph',
    passed: firstParagraph.includes(kw),
  });

  const wordCount = plainContent.split(/\s+/).filter(Boolean).length;
  checks.push({
    label: `Content has at least 300 words (currently ${wordCount})`,
    passed: wordCount >= 300,
  });

  const keywordCount = (plainContent.match(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) ?? []).length;
  const density = wordCount > 0 ? (keywordCount / wordCount) * 100 : 0;
  checks.push({
    label: `Keyword density is between 1-3% (currently ${density.toFixed(1)}%)`,
    passed: density >= 1 && density <= 3,
  });

  const passedCount = checks.filter((c) => c.passed).length;
  const score: 'good' | 'ok' | 'bad' = passedCount === checks.length ? 'good' : passedCount >= checks.length / 2 ? 'ok' : 'bad';

  return { checks, score };
}

export function TourForm({ tour, defaultCategory = 'trekking' }: TourFormProps): JSX.Element {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [regions, setRegions] = useState<Region[]>([]);

  // Fetch regions for the trekking category dropdown
  useEffect(() => {
    let cancelled = false;
    async function loadRegions(): Promise<void> {
      try {
        const response = await adminService.getRegions({ limit: 100 });
        if (!cancelled && response.data) {
          setRegions(response.data.data ?? []);
        }
      } catch {
        // Silently fail — the dropdown will just be empty
      }
    }
    loadRegions();
    return () => {
      cancelled = true;
    };
  }, []);

  const [title, setTitle] = useState(tour?.title ?? '');
  const [overview, setOverview] = useState(tour?.overview ?? '');
  const [region, setRegion] = useState(tour?.region ?? '');
  const [category] = useState<Trek['category']>(tour?.category ?? defaultCategory);
  const [subCategory, setSubCategory] = useState<Trek['subCategory']>(tour?.subCategory);
  const [maxAltitude, setMaxAltitude] = useState(tour?.maxAltitude ?? '');
  const [bestSeason, setBestSeason] = useState(tour?.bestSeason ?? '');
  const [groupSize, setGroupSize] = useState(tour?.groupSize ?? '');
  const [priceAmount, setPriceAmount] = useState(tour?.price.amount ?? 0);
  const [priceCurrency] = useState<string>('USD');
  const [priceLabel] = useState<string>('USD/Person');
  const [durationValue, setDurationValue] = useState(tour?.duration.value ?? 1);
  const [durationUnit] = useState<Trek['duration']['unit']>('days');
  const [status, setStatus] = useState(tour?.status ?? 'active');
  const [tripGrade, setTripGrade] = useState(tour?.tripGrade ?? 'Moderate');
  const [country, setCountry] = useState(tour?.country ?? 'Nepal');
  const [activities, setActivities] = useState(tour?.activities ?? '');
  const [isPopular, setIsPopular] = useState(tour?.isPopular ?? false);

  const [highlights, setHighlights] = useState<string[]>(tour?.highlights ?? []);
  const [inclusions, setInclusions] = useState<string[]>(tour?.inclusions ?? []);
  const [exclusions, setExclusions] = useState<string[]>(tour?.exclusions ?? []);
  const [itinerary, setItinerary] = useState<ItineraryDay[]>(tour?.itinerary ?? []);
  const [gallery, setGallery] = useState<MediaItem[]>(
    (tour?.gallery ?? []).slice(1).map((g) => ({
      id: g.url,
      externalId: '',
      filename: g.url.split('/').pop() ?? '',
      originalName: g.alt ?? g.url.split('/').pop() ?? null,
      path: g.url,
      mimeType: null,
      folder: 'images' as const,
      size: 0,
      fileHash: null,
      createdAt: new Date().toISOString(),
    })),
  );
  const [featuredImage, setFeaturedImage] = useState<MediaItem | null>(
    tour?.gallery && tour.gallery.length > 0
      ? {
          id: tour.gallery[0].url,
          externalId: '',
          filename: tour.gallery[0].url.split('/').pop() ?? '',
          originalName: tour.gallery[0].alt ?? tour.gallery[0].url.split('/').pop() ?? null,
          path: tour.gallery[0].url,
          mimeType: null,
          folder: 'images' as const,
          size: 0,
          fileHash: null,
          createdAt: new Date().toISOString(),
        }
      : null,
  );
  const [featuredImagePickerOpen, setFeaturedImagePickerOpen] = useState(false);
  const [galleryPickerOpen, setGalleryPickerOpen] = useState(false);
  const [editingGalleryIndex, setEditingGalleryIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<TrekFAQ[]>(tour?.faqs ?? []);
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);
  const [routeInfo, setRouteInfo] = useState<RouteInfo>(tour?.routeInfo ?? emptyRouteInfo);
  const [departureInfo, setDepartureInfo] = useState<DepartureInfo>({
    ...(tour?.departureInfo ?? emptyDepartureInfo),
    fixDepartures: tour?.departureInfo?.fixDepartures ?? [],
  });

  const [routeMapImageUrl, setRouteMapImageUrl] = useState(
    tour?.routeMapImage ?? '',
  );

  const [altitudeChartImageUrl, setAltitudeChartImageUrl] = useState(
    tour?.altitudeChartImage ?? '',
  );

  // SEO fields
  const [focusKeyword, setFocusKeyword] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  const [showPreview, setShowPreview] = useState(false);
  const [previewImageIndex, setPreviewImageIndex] = useState<number | null>(null);

  // SEO analysis
  const seoAnalysis = analyzeSeo(focusKeyword, title, slugify(title), overview, seoDescription);
  const seoScoreColor = {
    good: 'bg-green-500',
    ok: 'bg-yellow',
    bad: 'bg-red-500',
  } as const;
  const seoScoreLabel = {
    good: 'Good',
    ok: 'Needs improvement',
    bad: 'Needs work',
  } as const;

  // Sync all form fields when the tour prop changes (for edit page)
  useEffect(() => {
    if (!tour) return;
    setTitle(tour.title ?? '');
    setOverview(tour.overview ?? '');
    setRegion(tour.region ?? '');
    // Category is locked to defaultCategory for new tours, or preserved when editing
    setSubCategory(tour.subCategory);
    setMaxAltitude(tour.maxAltitude ?? '');
    setBestSeason(tour.bestSeason ?? '');
    setGroupSize(tour.groupSize ?? '');
    setPriceAmount(tour.price?.amount ?? 0);
    setDurationValue(tour.duration?.value ?? 1);
    setStatus(tour.status ?? 'active');
    setIsPopular(tour.isPopular ?? false);
    setTripGrade(tour.tripGrade ?? 'Moderate');
    setCountry(tour.country ?? 'Nepal');
    setActivities(tour.activities ?? '');
    setHighlights(tour.highlights ?? []);
    setInclusions(tour.inclusions ?? []);
    setExclusions(tour.exclusions ?? []);
    setItinerary(tour.itinerary ?? []);
    setFaqs(tour.faqs ?? []);
    setRouteInfo(tour.routeInfo ?? emptyRouteInfo);
    setDepartureInfo({
      ...(tour.departureInfo ?? emptyDepartureInfo),
      fixDepartures: tour.departureInfo?.fixDepartures ?? [],
    });
    setGallery(
      (tour.gallery ?? []).slice(1).map((g) => ({
        id: g.url,
        externalId: '',
        filename: g.url.split('/').pop() ?? '',
        originalName: g.alt ?? g.url.split('/').pop() ?? null,
        path: g.url,
        mimeType: null,
        folder: 'images' as const,
        size: 0,
        fileHash: null,
        createdAt: new Date().toISOString(),
      })),
    );
    setFeaturedImage(
      tour.gallery && tour.gallery.length > 0
        ? {
            id: tour.gallery[0].url,
            externalId: '',
            filename: tour.gallery[0].url.split('/').pop() ?? '',
            originalName: tour.gallery[0].alt ?? tour.gallery[0].url.split('/').pop() ?? null,
            path: tour.gallery[0].url,
            mimeType: null,
            folder: 'images' as const,
            size: 0,
            fileHash: null,
            createdAt: new Date().toISOString(),
          }
        : null,
    );
    setRouteMapImageUrl(tour.routeMapImage ?? '');
    setAltitudeChartImageUrl(tour.altitudeChartImage ?? '');
  }, [tour]);

  const [routeMapPickerOpen, setRouteMapPickerOpen] = useState(false);
  const [altitudeChartPickerOpen, setAltitudeChartPickerOpen] = useState(false);
  const [fixDepartureDateInput, setFixDepartureDateInput] = useState('');

  /** Tracks which itinerary day cards are expanded (by day number). */
  const [expandedDays, setExpandedDays] = useState<Set<number>>(() => new Set());
  const toggleDay = (day: number): void => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(day)) next.delete(day);
      else next.add(day);
      return next;
    });
  };

  /** Tracks which itinerary day's image picker is open (by index). */
  const [itineraryImagePickerIndex, setItineraryImagePickerIndex] = useState<number | null>(null);

  function clearRouteMap(): void {
    setRouteMapImageUrl('');
  }
  function clearAltitudeChart(): void {
    setAltitudeChartImageUrl('');
  }

  function updateHighlights(index: number, value: string) {
    setHighlights((prev) => prev.map((h, i) => (i === index ? value : h)));
  }
  function addHighlight() { setHighlights((prev) => [...prev, '']); }
  function removeHighlight(index: number) { setHighlights((prev) => prev.filter((_, i) => i !== index)); }

  function updateInclusion(index: number, value: string) {
    setInclusions((prev) => prev.map((h, i) => (i === index ? value : h)));
  }
  function addInclusion() { setInclusions((prev) => [...prev, '']); }
  function removeInclusion(index: number) { setInclusions((prev) => prev.filter((_, i) => i !== index)); }

  function updateExclusion(index: number, value: string) {
    setExclusions((prev) => prev.map((h, i) => (i === index ? value : h)));
  }
  function addExclusion() { setExclusions((prev) => [...prev, '']); }
  function removeExclusion(index: number) { setExclusions((prev) => prev.filter((_, i) => i !== index)); }

  function updateItineraryDay(index: number, field: keyof ItineraryDay, value: unknown) {
    setItinerary((prev) => prev.map((d, i) => (i === index ? { ...d, [field]: value } : d)));
  }
  function addItineraryDay() {
    setItinerary((prev) => [...prev, emptyItineraryDay(prev.length + 1)]);
  }
  function removeItineraryDay(index: number) {
    setItinerary((prev) => prev.filter((_, i) => i !== index).map((d, i) => ({ ...d, day: i + 1 })));
  }

  function removeGalleryItem(index: number) { setGallery((prev) => prev.filter((_, i) => i !== index)); }

  function updateFaq(index: number, field: 'question' | 'answer', value: string) {
    setFaqs((prev) => prev.map((f, i) => (i === index ? { ...f, [field]: value } : f)));
  }
  function addFaq() { setFaqs((prev) => [...prev, { question: '', answer: '' }]); }
  function removeFaq(index: number) { setFaqs((prev) => prev.filter((_, i) => i !== index)); }

  function updateRoute(field: keyof RouteInfo, value: string) {
    setRouteInfo((prev) => ({ ...prev, [field]: value }));
  }

  function updateDeparture(field: keyof DepartureInfo, value: unknown) {
    setDepartureInfo((prev) => ({ ...prev, [field]: value }));
  }
  function toggleAvailableDay(day: string) {
    setDepartureInfo((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day],
    }));
  }
  function toggleFixDeparture(date: string) {
    setDepartureInfo((prev) => {
      const list = prev.fixDepartures ?? [];
      return {
        ...prev,
        fixDepartures: list.includes(date)
          ? list.filter((d) => d !== date)
          : [...list, date].sort(),
      };
    });
  }
  function clearFixDepartures() {
    setDepartureInfo((prev) => ({ ...prev, fixDepartures: [] }));
  }

  function validate(): string | null {
    if (!title.trim()) return 'Title is required';
    if (!slugify(title)) return 'Slug is required (title must contain letters or numbers)';
    if (!overview.trim()) return 'Overview is required';
    if (!maxAltitude.trim()) return 'Max altitude is required';
    if (!bestSeason.trim()) return 'Best season is required';
    if (!groupSize.trim()) return 'Group size is required';
    if (priceAmount < 0) return 'Price must be positive';
    if (durationValue < 1) return 'Duration must be at least 1';
    if (!activities.trim()) return 'Activities are required';
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setSubmitError(validationError);
      return;
    }
    setSubmitError(null);
    setSubmitting(true);

    // Build gallery: featured image first, then additional gallery images
    const builtGallery: Array<{ url: string; alt: string; type: 'image' | 'video' }> = [];
    if (featuredImage) {
      builtGallery.push({
        url: featuredImage.path,
        alt: featuredImage.originalName ?? featuredImage.filename,
        type: 'image',
      });
    }
    for (const item of gallery) {
      builtGallery.push({
        url: item.path,
        alt: item.originalName ?? item.filename,
        type: 'image',
      });
    }

    const payload: AdminTourInput = {
      title: title.trim(),
      slug: slugify(title),
      overview: overview.trim(),
      highlights,
      itinerary,
      inclusions,
      exclusions,
      gallery: builtGallery,
      routeMapImage: routeMapImageUrl || undefined,
      altitudeChartImage: altitudeChartImageUrl || undefined,
      faqs,
      routeInfo,
      duration: { value: durationValue, unit: durationUnit },
      departureInfo,
      price: { amount: priceAmount, currency: priceCurrency, label: priceLabel },
      discountPercent: 0,
      maxAltitude: maxAltitude.trim(),
      bestSeason: bestSeason.trim(),
      groupSize: groupSize.trim(),
      region: region.trim() || undefined,
      category,
      subCategory: category === 'tibet' ? subCategory : undefined,
      isPopular,
      status,
      tripGrade: tripGrade.trim(),
      country: country.trim(),
      activities: activities.trim(),
    };

    try {
      if (tour) {
        await adminService.updateTour(tour.id, payload);
      } else {
        await adminService.createTour(payload);
      }

      // Instantly invalidate cached frontend pages so the change is visible
      // without waiting for the 60s revalidate window.
      const slug = slugify(title);
      const categoryPaths: Record<string, string> = {
        'trekking': '/trekking',
        'peak-climbing': '/peak-climbing',
        'mountain-biking': '/mountain-biking',
        'heli-tours': '/heli-tours',
        'wellness-journey': '/wellness-journey',
        'fast-packing-trips': '/fast-packing-trips',
      };
      // Tibet splits into two frontend listing pages by sub-category.
      const tibetPaths = ['/tibet', '/tibet/mountain-biking'];
      const categoryPath = categoryPaths[category];
      const candidatePaths: string[] = [
        '/',
        ...(categoryPath ? [categoryPath] : []),
        ...(category === 'tibet' ? tibetPaths : []),
        ...(slug ? [`${categoryPath ?? ''}/${slug}`] : []),
        ...(tour?.slug && tour.slug !== slug ? [`${categoryPath ?? ''}/${tour.slug}`] : []),
      ];
      await revalidateFrontend({
        paths: candidatePaths.filter((p): p is string => Boolean(p)),
        tags: ['tours', ...(slug ? [`tour:${slug}`] : []), ...(tour?.slug && tour.slug !== slug ? [`tour:${tour.slug}`] : [])],
      });

      const redirectMap: Record<string, string> = {
        'trekking': '/admin/trekking',
        'peak-climbing': '/admin/peak-climbing',
        'mountain-biking': '/admin/mountain-biking',
        'tibet': '/admin/tibet',
      };
      router.push(redirectMap[category] ?? '/admin/trekking');
    } catch (err: unknown) {
      // err is either a HandledError (from errorHandler) or a plain object
      // with a `message` property. Extract the message regardless of type.
      let message = 'Failed to save tour.';
      if (err instanceof Error) {
        message = err.message;
      } else if (typeof err === 'object' && err !== null && 'message' in err) {
        message = String((err as { message: unknown }).message);
      }
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700" role="alert">
          {submitError}
        </div>
      )}

      {/* Top header: Title + Slug + Save */}
      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-end gap-4">
          <div className="min-w-0 flex-1">
            <Input
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Everest Base Camp Trek"
              required
            />
            <div className="mt-2 flex items-center gap-2 rounded-md border border-dashed border-gray-300 bg-gray-50 px-3 py-2">
              <span className="font-semibold text-[10px] uppercase tracking-wider text-gray-900">
                Slug
              </span>
              <code className="break-all font-mono text-xs text-text">
                {slugify(title) || '—'}
              </code>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="whitespace-nowrap text-sm font-medium text-gray-900">Status:</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as Trek['status'])}
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-text focus:outline-none focus:ring-1 focus:ring-text"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="isPopular" checked={isPopular} onCheckedChange={(c) => setIsPopular(c === true)} />
              <label htmlFor="isPopular" className="text-sm font-medium text-gray-900">Mark as Popular Tour</label>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button type="submit" disabled={submitting}>
                <Save className="mr-1.5 h-4 w-4" />
                {submitting ? 'Saving...' : tour ? 'Update Tour' : 'Create Tour'}
              </Button>
              <Button type="button" variant="secondary" onClick={() => router.push('/admin/trekking')}>
                Cancel
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="whitespace-nowrap text-sm font-medium text-gray-900">Duration:</label>
              <input
                type="number"
                value={durationValue}
                onChange={(e) => setDurationValue(Number(e.target.value))}
                min={1}
                className="w-20 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-text focus:outline-none focus:ring-1 focus:ring-text"
              />
              <span className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-700">
                Days
              </span>
            </div>
            <div className="flex items-center gap-2">
              <label className="whitespace-nowrap text-sm font-medium text-gray-900">Price:</label>
              <span className="text-sm font-medium text-gray-700">$</span>
              <input
                type="number"
                value={priceAmount}
                onChange={(e) => setPriceAmount(Number(e.target.value))}
                min={0}
                placeholder="0"
                className="w-24 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-text focus:outline-none focus:ring-1 focus:ring-text"
              />
            <span className="rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm font-semibold text-gray-700">
              USD/Person
            </span>
            </div>
          </div>
        </div>
        </div>

        {/* Two-column layout */}
        <div className="grid gap-6 lg:grid-cols-3">

        {/* ===== LEFT COLUMN (cards) ===== */}
        <div className="space-y-6 lg:col-span-2">

          {/* --- Overview Card --- */}
          <Card>
            <CardHeader>
              <CardTitle>Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <TiptapEditor
                content={overview}
                onChange={(html) => setOverview(html)}
                placeholder="Write a detailed overview of the tour..."
              />
            </CardContent>
          </Card>

          {/* --- Highlights Card --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Highlights</CardTitle>
                <Button type="button" size="sm" variant="ghost" onClick={addHighlight}>
                  <Plus className="h-3.5 w-3.5" /> Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {highlights.length === 0 && (
                <p className="font-medium text-sm italic text-navy">No highlights added yet.</p>
              )}
              {highlights.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-2.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold text-navy">
                    {i + 1}
                  </span>
                  <input
                    type="text"
                    value={item}
                    onChange={(e) => updateHighlights(i, e.target.value)}
                    placeholder="e.g. Stunning mountain views"
                    className="w-full rounded-lg border border-gray-500 px-3 py-2 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                  />
                  <button type="button" onClick={() => removeHighlight(i)} className="mt-2 text-red-400 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* --- Inclusions & Exclusions Card --- */}
          <Card>
            <CardHeader>
              <CardTitle>Inclusions & Exclusions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">
                    <Check className="mr-1 inline h-3.5 w-3.5 text-green-600" />
                    Inclusions
                  </span>
                  <Button type="button" size="sm" variant="ghost" onClick={addInclusion}>
                    <Plus className="h-3.5 w-3.5" /> Add
                  </Button>
                </div>
                <div className="mt-2 space-y-2">
                  {inclusions.length === 0 && <p className="font-medium text-xs italic text-text">None added yet.</p>}
                  {inclusions.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-2.5 text-green-500"><Check className="h-4 w-4" /></span>
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => updateInclusion(i, e.target.value)}
                        placeholder="e.g. All meals during trek"
                        className="w-full rounded-lg border border-gray-500 px-3 py-2 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                      />
                      <button type="button" onClick={() => removeInclusion(i)} className="mt-2 text-red-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">
                    <X className="mr-1 inline h-3.5 w-3.5 text-red-500" />
                    Exclusions
                  </span>
                  <Button type="button" size="sm" variant="ghost" onClick={addExclusion}>
                    <Plus className="h-3.5 w-3.5" /> Add
                  </Button>
                </div>
                <div className="mt-2 space-y-2">
                  {exclusions.length === 0 && <p className="font-medium text-xs italic text-text">None added yet.</p>}
                  {exclusions.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="mt-2.5 text-red-400"><X className="h-4 w-4" /></span>
                      <input
                        type="text"
                        value={item}
                        onChange={(e) => updateExclusion(i, e.target.value)}
                        placeholder="e.g. International flights"
                        className="w-full rounded-lg border border-gray-500 px-3 py-2 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                      />
                      <button type="button" onClick={() => removeExclusion(i)} className="mt-2 text-red-400 hover:text-red-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* --- Itinerary Card --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Itinerary</CardTitle>
                <Button type="button" size="sm" variant="ghost" onClick={addItineraryDay}>
                  <Plus className="h-3.5 w-3.5" /> Add Day
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {itinerary.length === 0 && (
                <p className="font-medium text-sm italic text-navy">No itinerary days added yet.</p>
              )}
              {itinerary.map((day, i) => {
                const isExpanded = expandedDays.has(day.day);
                return (
                  <div key={i} className="relative rounded-lg border border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-white">
                          {day.day}
                        </span>
                        <span className="text-sm font-semibold text-navy">
                          Day {day.day}
                          {day.title && (
                            <span className="ml-2 font-normal text-gray-900">— {day.title}</span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => removeItineraryDay(i)}
                          className="rounded p-1.5 text-red-400 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:text-red-600"
                          aria-label={`Remove day ${day.day}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleDay(day.day)}
                          className="rounded-md border border-gray-300 bg-white p-1.5 text-text transition-colors hover:bg-white hover:text-text focus:outline-none focus-visible:bg-white"
                          aria-label={isExpanded ? `Collapse day ${day.day}` : `Expand day ${day.day}`}
                          aria-expanded={isExpanded}
                        >
                          {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>
                    {isExpanded && (
                      <div className="space-y-3 border-t border-gray-200 p-4">
                        <Input
                          label="Title"
                          value={day.title}
                          onChange={(e) => updateItineraryDay(i, 'title', e.target.value)}
                          placeholder="e.g. Arrival in Kathmandu"
                        />
                        <div>
                          <label className="mb-1 block text-sm font-medium text-gray-900">Day Image</label>
                          {day.image ? (
                            <div className="relative">
                              <div className="overflow-hidden rounded-lg border border-gray-300 bg-gray-50">
                                <img
                                  src={day.image}
                                  alt={`Day ${day.day} preview`}
                                  className="h-48 w-full object-cover"
                                />
                              </div>
                              <div className="mt-2 flex items-center justify-between gap-2">
                                <p className="truncate text-xs text-gray-900">{day.image}</p>
                                <div className="flex shrink-0 gap-2">
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => setItineraryImagePickerIndex(i)}
                                  >
                                    <ImageIcon className="h-3.5 w-3.5" />
                                    Replace
                                  </Button>
                                  <Button
                                    type="button"
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => updateItineraryDay(i, 'image', undefined)}
                                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    Remove
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setItineraryImagePickerIndex(i)}
                              className="flex w-full flex-col items-center justify-center rounded-lg border border-dashed border-gray-500 bg-white p-4 transition-colors hover:border-gray-300 hover:bg-white/30 focus:outline-none focus-visible:border-gray-300"
                            >
                              <ImageIcon className="mb-2 h-6 w-6 text-text" aria-hidden="true" />
                              <span className="text-xs font-semibold text-navy">Add Day Image</span>
                              <span className="mt-0.5 text-[10px] text-gray-900">Optional — shown at top of day content</span>
                            </button>
                          )}
                        </div>
                        <div>
                          <label className="mb-1 block text-sm font-medium text-gray-900">Description</label>
                          <TiptapEditor
                            content={day.description}
                            onChange={(html) => updateItineraryDay(i, 'description', html)}
                            placeholder="Describe the day's activities..."
                          />
                        </div>
                        <div className="grid gap-3 md:grid-cols-4">
                          <Input
                            label="Trail Time"
                            value={day.trailTime ?? ''}
                            onChange={(e) => updateItineraryDay(i, 'trailTime', e.target.value)}
                            placeholder="e.g. 5-6 hours"
                          />
                          <Input
                            label="Sleeping Altitude"
                            value={day.sleepingAltitude ?? ''}
                            onChange={(e) => updateItineraryDay(i, 'sleepingAltitude', e.target.value)}
                            placeholder="e.g. 1,400m"
                          />
                          <Input
                            label="Meal"
                            value={day.meal ?? ''}
                            onChange={(e) => updateItineraryDay(i, 'meal', e.target.value)}
                            placeholder="Breakfast, Lunch, Dinner"
                          />
                          <Input
                            label="Accommodation"
                            value={day.accommodation ?? ''}
                            onChange={(e) => updateItineraryDay(i, 'accommodation', e.target.value)}
                            placeholder="e.g. Hotel"
                          />
                        </div>
                        <Input
                          label="Activities (comma separated)"
                          value={(day.activities ?? []).join(', ')}
                          onChange={(e) => updateItineraryDay(i, 'activities', e.target.value.split(', '))}
                          placeholder="Sightseeing, Trekking, Rest"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* --- Route Map Card --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-text" />
                <CardTitle>Route Map</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-900">Route Map Image</label>
                {routeMapImageUrl ? (
                  <div className="relative">
                    <div className="overflow-hidden rounded-lg border border-gray-300 bg-gray-50">
                      <img
                        src={routeMapImageUrl}
                        alt="Route map preview"
                        className="h-[28rem] w-full object-contain"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="font-medium truncate text-xs text-gray-900">{routeMapImageUrl}</p>
                      <div className="flex shrink-0 gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setRouteMapPickerOpen(true)}
                        >
                          <ImageIcon className="h-3.5 w-3.5" />
                          Replace
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={clearRouteMap}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRouteMapPickerOpen(true)}
                    className="flex aspect-video w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-gray-500 bg-white transition-colors hover:border-gray-300 hover:bg-white/30 focus:outline-none focus-visible:border-gray-300"
                  >
                    <ImageIcon className="mb-2 h-8 w-8 text-text" aria-hidden="true" />
                    <span className="text-sm font-semibold text-navy">Choose from Media Library</span>
                    <span className="mt-1 text-xs text-gray-900">Upload a new image or pick an existing one</span>
                  </button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* --- Fix Departure Card --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-text" />
                <CardTitle>Fix Departure</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="fix-departure-date" className="block text-sm font-medium text-gray-900">
                    Fix Departure Dates
                  </label>
                  {(departureInfo.fixDepartures?.length ?? 0) > 0 && (
                    <button
                      type="button"
                      onClick={clearFixDepartures}
                      className="text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <p className="font-medium mb-2 text-xs text-gray-900">
                  Add specific upcoming dates for this tour. Pick a date, then click Add. Selected dates appear below.
                </p>
                <div className="flex items-center gap-2">
                  <input
                    id="fix-departure-date"
                    type="date"
                    value={fixDepartureDateInput}
                    min={new Date().toISOString().slice(0, 10)}
                    onChange={(e) => setFixDepartureDateInput(e.target.value)}
                    className="flex-1 rounded-lg border border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                  />
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    disabled={!fixDepartureDateInput}
                    onClick={() => {
                      if (
                        fixDepartureDateInput &&
                        !departureInfo.fixDepartures?.includes(fixDepartureDateInput)
                      ) {
                        toggleFixDeparture(fixDepartureDateInput);
                        setFixDepartureDateInput('');
                      }
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add
                  </Button>
                </div>
                {(departureInfo.fixDepartures?.length ?? 0) > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {departureInfo.fixDepartures!.map((date) => (
                      <span
                        key={date}
                        className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-text"
                      >
                        {new Date(date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                        <button
                          type="button"
                          onClick={() => toggleFixDeparture(date)}
                          className="rounded p-0.5 text-text transition-colors hover:bg-white hover:text-text focus:outline-none"
                          aria-label={`Remove ${date}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                </div>
              )}
            </div>
            </CardContent>
          </Card>

          {/* --- Altitude Chart Card --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-text" />
                <CardTitle>Altitude Chart</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg bg-gray-50 p-3 text-sm text-gray-900">
                Altitude data is derived from the itinerary day altitudes above.
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-900">Altitude Chart Image</label>
                {altitudeChartImageUrl ? (
                  <div className="relative">
                    <div className="overflow-hidden rounded-lg border border-gray-300 bg-gray-50">
                      <img
                        src={altitudeChartImageUrl}
                        alt="Altitude chart preview"
                        className="h-[28rem] w-full object-contain"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="font-medium truncate text-xs text-gray-900">{altitudeChartImageUrl}</p>
                      <div className="flex shrink-0 gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setAltitudeChartPickerOpen(true)}
                        >
                          <ImageIcon className="h-3.5 w-3.5" />
                          Replace
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={clearAltitudeChart}
                          className="text-red-600 hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAltitudeChartPickerOpen(true)}
                    className="flex aspect-video w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-gray-500 bg-white transition-colors hover:border-gray-300 hover:bg-white/30 focus:outline-none focus-visible:border-gray-300"
                  >
                    <ImageIcon className="mb-2 h-8 w-8 text-text" aria-hidden="true" />
                    <span className="text-sm font-semibold text-navy">Choose from Media Library</span>
                    <span className="mt-1 text-xs text-gray-900">Upload a new image or pick an existing one</span>
                  </button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* --- FAQ Card --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Frequently Asked Questions</CardTitle>
                <Button type="button" size="sm" variant="ghost" onClick={addFaq}>
                  <Plus className="h-3.5 w-3.5" /> Add FAQ
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.length === 0 && (
                <p className="font-medium text-sm italic text-navy">No FAQs added yet.</p>
              )}
              {faqs.map((faq, i) => {
                const isExpanded = expandedFaqIndex === i;
                return (
                  <div key={i} className="rounded-lg border border-gray-200 bg-gray-50">
                    <button
                      type="button"
                      onClick={() => setExpandedFaqIndex(isExpanded ? null : i)}
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <HelpCircle className="h-4 w-4 shrink-0 text-text" />
                        <span className="text-sm font-semibold text-navy">FAQ #{i + 1}</span>
                        {faq.question && (
                          <span className="truncate text-sm font-normal text-gray-900">
                            — {faq.question}
                          </span>
                        )}
                      </div>
                      <div className="flex shrink-0 items-center gap-1">
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFaq(i);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              e.stopPropagation();
                              removeFaq(i);
                            }
                          }}
                          className="rounded p-1 text-red-400 hover:text-red-600"
                          aria-label="Remove FAQ"
                        >
                          <Trash2 className="h-4 w-4" />
                        </span>
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-text" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-text" />
                        )}
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="space-y-3 border-t border-gray-200 p-4">
                        <Input
                          label="Question"
                          value={faq.question}
                          onChange={(e) => updateFaq(i, 'question', e.target.value)}
                          placeholder="e.g. What is the best time to go?"
                        />
                        <div>
                          <label className="mb-1 block text-sm font-medium text-gray-900">Answer</label>
                          <TiptapEditor
                            content={faq.answer}
                            onChange={(html) => updateFaq(i, 'answer', html)}
                            placeholder="Write the answer..."
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </CardContent>
          </Card>

        </div>

        {/* ===== RIGHT SIDEBAR ===== */}
        <div className="space-y-6">

          {/* --- Featured Image --- */}
          <Card>
            <CardHeader>
              <CardTitle>Featured Image</CardTitle>
              <p className="font-medium mt-1 text-xs text-gray-900">
                Used as the tour card image and the first image in the slider.
              </p>
            </CardHeader>
            <CardContent>
              <div className="relative w-full overflow-hidden rounded-lg border-2 border-dashed border-gray-300 transition-colors hover:border-yellow">
                <button
                  type="button"
                  onClick={() => setFeaturedImagePickerOpen(true)}
                  className="block w-full"
                >
                  {featuredImage ? (
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featuredImage.path}
                        alt={featuredImage.originalName ?? featuredImage.filename}
                        className="h-48 w-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 pr-12">
                        <p className="truncate text-xs font-medium text-white">
                          {featuredImage.originalName ?? featuredImage.filename}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-48 flex-col items-center justify-center bg-gray-50 p-4">
                      <ImageIcon className="h-8 w-8 text-gray-400" />
                      <p className="font-medium mt-2 text-sm text-gray-900">Click to select featured image</p>
                      <p className="font-medium text-xs text-gray-900">From media library</p>
                    </div>
                  )}
                </button>
                {featuredImage && (
                  <button
                    type="button"
                    onClick={() => setFeaturedImage(null)}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-white shadow-md hover:bg-red-600"
                    aria-label="Remove featured image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* --- Gallery Images --- */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Gallery Images</CardTitle>
                  <p className="font-medium mt-1 text-xs text-gray-900">
                    Additional images shown in the slider after the featured image.
                  </p>
                </div>
                <Button type="button" size="sm" variant="outline" onClick={() => setGalleryPickerOpen(true)}>
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Add Image
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {gallery.length === 0 ? (
                <button
                  type="button"
                  onClick={() => setGalleryPickerOpen(true)}
                  className="flex w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-8 transition-colors hover:border-yellow"
                >
                  <ImageIcon className="h-8 w-8 text-gray-400" />
                  <p className="font-medium mt-2 text-sm text-gray-900">Click to add gallery images</p>
                  <p className="font-medium text-xs text-gray-900">From media library</p>
                </button>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {gallery.map((item, i) => (
                    <div key={i} className="group relative overflow-hidden rounded-lg border border-gray-200">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingGalleryIndex(i);
                          setGalleryPickerOpen(true);
                        }}
                        className="block w-full"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.path}
                          alt={item.originalName ?? item.filename}
                          className="aspect-square w-full object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeGalleryItem(i)}
                        className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white opacity-0 transition-opacity group-hover:opacity-100"
                        aria-label="Remove image"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                      <p className="truncate bg-gray-50 px-2 py-1 text-xs text-gray-900">
                        {item.originalName ?? item.filename}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* --- Select the Region (Trekking only) --- */}
          {category === 'trekking' && (
            <Card>
              <CardHeader>
                <CardTitle>Select the Region</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-900">
                    <MapPin className="mr-1 inline h-3.5 w-3.5 text-text" />
                    Region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                  >
                    <option value="">— Select a region —</option>
                    {(() => {
                      const activeRegions = regions
                        .filter((r) => r.isActive)
                        .sort((a, b) => a.order - b.order);
                      const regionExists = activeRegions.some((r) => r.name === region);
                      const options = [...activeRegions];
                      if (region && !regionExists) {
                        options.push({
                          id: '__legacy__',
                          name: region,
                          slug: '',
                          image: null,
                          description: '',
                          shortDescription: '',
                          order: 9999,
                          isActive: true,
                          createdAt: '',
                          updatedAt: '',
                        });
                      }
                      return options.map((r) => (
                        <option key={r.id} value={r.name}>
                          {r.name}
                          {r.id === '__legacy__' ? ' (legacy)' : ''}
                        </option>
                      ));
                    })()}
                  </select>
                  {regions.length === 0 && (
                    <p className="mt-1 text-xs text-gray-900">
                      No regions available.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* --- Sub-category (Tibet only) --- */}
          {category === 'tibet' && (
            <Card>
              <CardHeader>
                <CardTitle>Tibet Sub-category</CardTitle>
                <p className="font-medium mt-1 text-xs text-gray-900">
                  Determines which public listing page this tour appears on.
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-900">
                    <Mountain className="mr-1 inline h-3.5 w-3.5 text-text" />
                    Sub-category
                  </label>
                  <select
                    value={subCategory ?? ''}
                    onChange={(e) =>
                      setSubCategory(
                        e.target.value
                          ? (e.target.value as Trek['subCategory'])
                          : undefined,
                      )
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                  >
                    <option value="">— Select a sub-category —</option>
                    <option value="tibet-trip">Tibet Trip</option>
                    <option value="tibet-mountain-biking">Tibet Mountain Biking</option>
                  </select>
                  <p className="font-medium mt-1 text-xs text-gray-900">
                    Tibet Trip → /tibet · Tibet Mountain Biking → /tibet/mountain-biking
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* --- Quick Info --- */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Input
                label="Trip Grade"
                value={tripGrade}
                onChange={(e) => setTripGrade(e.target.value)}
                placeholder="e.g. Moderate, Challenging"
                leftIcon={<TrendingUp className="h-4 w-4" />}
              />
              <Input
                label="Starts"
                value={routeInfo.origin}
                onChange={(e) => updateRoute('origin', e.target.value)}
                placeholder="e.g. Kathmandu"
                leftIcon={<MapPin className="h-4 w-4" />}
              />
              <Input
                label="Ends"
                value={routeInfo.destination}
                onChange={(e) => updateRoute('destination', e.target.value)}
                placeholder="e.g. Lukla"
                leftIcon={<Flag className="h-4 w-4" />}
              />
              <Input
                label="Max Altitude"
                value={maxAltitude}
                onChange={(e) => setMaxAltitude(e.target.value)}
                placeholder="e.g. 5,545m"
                leftIcon={<Mountain className="h-4 w-4" />}
              />
              <Input
                label="Best Season"
                value={bestSeason}
                onChange={(e) => setBestSeason(e.target.value)}
                placeholder="e.g. Spring & Autumn"
                leftIcon={<Clock className="h-4 w-4" />}
              />
              <Input
                label="Group Size"
                value={groupSize}
                onChange={(e) => setGroupSize(e.target.value)}
                placeholder="e.g. 2-12 persons"
                leftIcon={<Users className="h-4 w-4" />}
              />
              <Input
                label="Activities"
                value={activities}
                onChange={(e) => setActivities(e.target.value)}
                placeholder="e.g. Trekking, Sightseeing"
                leftIcon={<Flag className="h-4 w-4" />}
              />
            </CardContent>
          </Card>

          {/* --- Yoast-like SEO Box --- */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-text" />
                <h3 className="text-sm font-bold text-navy">SEO Optimization</h3>
              </div>
              {focusKeyword && (
                <div className="flex items-center gap-2">
                  <div className={cn('h-2 w-2 rounded-full', seoScoreColor[seoAnalysis.score])} />
                  <span className="text-xs font-semibold text-gray-900">
                    {seoScoreLabel[seoAnalysis.score]}
                  </span>
                </div>
              )}
            </div>

            <div className="space-y-4 p-5">
              {/* Focus Keyword */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-900">
                  <Search className="h-3.5 w-3.5" />
                  Focus Keyword
                </label>
                <Input
                  placeholder="e.g. everest base camp trek"
                  className="mt-1.5"
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  The main keyword you want this tour to rank for in search engines.
                </p>
              </div>

              {/* SEO Title */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-900">SEO Title</label>
                  <span
                    className={cn(
                      'text-xs',
                      seoTitle.length > 60 ? 'text-red-500' : 'text-gray-400',
                    )}
                  >
                    {seoTitle.length}/60
                  </span>
                </div>
                <Input
                  placeholder="Custom title for search engines..."
                  className="mt-1.5"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  Optimal length: 50-60 characters.
                </p>
              </div>

              {/* Meta Description */}
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-900">Meta Description</label>
                  <span
                    className={cn(
                      'text-xs',
                      seoDescription.length > 160 ? 'text-red-500' : 'text-gray-400',
                    )}
                  >
                    {seoDescription.length}/160
                  </span>
                </div>
                <textarea
                  placeholder="Brief description shown in search results..."
                  rows={3}
                  className="mt-1.5 w-full rounded-lg border border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 placeholder:text-gray-400 focus:border-gray-300 focus:outline-none focus:ring-1 focus:ring-text"
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                />
                <p className="font-medium mt-1 text-xs text-gray-900">
                  Optimal length: 120-160 characters.
                </p>
              </div>

              {/* Google Preview */}
              <div className="rounded-lg border border-gray-200 bg-white p-3">
                <p className="font-medium text-xs text-gray-900">Google Preview</p>
                <p className="mt-1 text-base font-medium text-blue-700 hover:underline line-clamp-1">
                  {seoTitle || title || 'Tour title'}
                </p>
                <p className="font-medium mt-0.5 text-xs text-green-700 line-clamp-1">
                  /{category}/{slugify(title) || 'tour-url'}
                </p>
                <p className="font-medium mt-0.5 text-sm text-gray-900 line-clamp-2">
                  {seoDescription || 'No meta description set.'}
                </p>
              </div>

              {/* SEO Analysis Checks */}
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-900">
                    SEO Analysis
                  </p>
                  <ul className="space-y-1.5">
                    {seoAnalysis.checks.map((check, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs">
                        {check.passed ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />
                        ) : (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-500" />
                        )}
                        <span className={check.passed ? 'text-green-700' : 'text-red-600'}>
                          {check.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
            </div>
          </div>

        </div>
      </div>

      {/* Media Library Pickers for featured image and gallery */}
      <MediaLibraryPicker
        open={featuredImagePickerOpen}
        onClose={() => setFeaturedImagePickerOpen(false)}
        onSelect={(item) => setFeaturedImage(item)}
        selectedUrl={featuredImage?.path}
        folder="images"
      />
      <MediaLibraryPicker
        open={galleryPickerOpen}
        onClose={() => setGalleryPickerOpen(false)}
        onSelect={(item) => {
          if (editingGalleryIndex !== null) {
            setGallery((prev) => prev.map((g, i) => (i === editingGalleryIndex ? item : g)));
            setEditingGalleryIndex(null);
          } else {
            setGallery((prev) => [...prev, item]);
          }
        }}
        folder="images"
      />

      {/* Media Library Pickers for route map and altitude chart */}
      <MediaLibraryPicker
        open={routeMapPickerOpen}
        onClose={() => setRouteMapPickerOpen(false)}
        onSelect={(item) => setRouteMapImageUrl(item.path)}
        selectedUrl={routeMapImageUrl}
        folder="images"
      />
      <MediaLibraryPicker
        open={altitudeChartPickerOpen}
        onClose={() => setAltitudeChartPickerOpen(false)}
        onSelect={(item) => setAltitudeChartImageUrl(item.path)}
        selectedUrl={altitudeChartImageUrl}
        folder="images"
      />

      {/* Media Library Picker for itinerary day images */}
      <MediaLibraryPicker
        open={itineraryImagePickerIndex !== null}
        onClose={() => setItineraryImagePickerIndex(null)}
        onSelect={(item) => {
          if (itineraryImagePickerIndex !== null) {
            updateItineraryDay(itineraryImagePickerIndex, 'image', item.path);
            setItineraryImagePickerIndex(null);
          }
        }}
        selectedUrl={itineraryImagePickerIndex !== null ? (itinerary[itineraryImagePickerIndex]?.image ?? undefined) : undefined}
        folder="images"
      />
    </form>
  );
}
