'use client';

import { useState, type JSX } from 'react';
import Image from 'next/image';
import {
  Clock,
  Mountain,
  Users,
  Calendar,
  MapPin,
  Flag,
  Compass,
  Check,
  X,
  TrendingUp,
  Map as MapIcon,
  ChevronLeft,
  ChevronRight,
  Save,
  Edit3,
  Plus,
  Trash2,
  GripVertical,
  HelpCircle,
  Eye,
  EyeOff,
  ImageIcon,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TiptapEditor } from '@/components/ui/tiptap-editor';
import type { Trek, ItineraryDay, FAQ, RouteInfo, DepartureInfo } from '@/types/trek';
import type { MediaItem, Duration, Price } from '@/types/common';
import { formatPrice, formatDuration } from '@/lib/formatters';
import { adminService } from '@/services/endpoints/admin';

interface AdminTourDetailProps {
  tour: Trek;
}

export function AdminTourDetail({ tour: initialTour }: AdminTourDetailProps): JSX.Element {
  const [tour, setTour] = useState<Trek>(initialTour);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [editingSections, setEditingSections] = useState<Set<string>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const toggleSection = (section: string) => {
    setEditingSections((prev) => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const isEditing = (section: string) => editingSections.has(section);

  const updateField = <K extends keyof Trek>(key: K, value: Trek[K]) => {
    setTour((prev) => ({ ...prev, [key]: value }));
  };

  const updateMediaItem = (index: number, field: keyof MediaItem, value: string) => {
    setTour((prev) => {
      const gallery = [...prev.gallery];
      gallery[index] = { ...gallery[index], [field]: value };
      return { ...prev, gallery };
    });
  };

  const addMediaItem = () => {
    setTour((prev) => ({
      ...prev,
      gallery: [...prev.gallery, { url: '', alt: '', type: 'image' as const }],
    }));
  };

  const removeMediaItem = (index: number) => {
    setTour((prev) => {
      const newGallery = prev.gallery.filter((_, i) => i !== index);
      const maxIndex = newGallery.length - 1;
      if (activeSlide > maxIndex) {
        setActiveSlide(maxIndex);
      }
      return { ...prev, gallery: newGallery };
    });
  };

  const updateArrayItem = (key: 'highlights' | 'inclusions' | 'exclusions', index: number, value: string) => {
    setTour((prev) => {
      const arr = [...prev[key]];
      arr[index] = value;
      return { ...prev, [key]: arr };
    });
  };

  const addArrayItem = (key: 'highlights' | 'inclusions' | 'exclusions') => {
    setTour((prev) => ({
      ...prev,
      [key]: [...prev[key], ''],
    }));
  };

  const removeArrayItem = (key: 'highlights' | 'inclusions' | 'exclusions', index: number) => {
    setTour((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, i) => i !== index),
    }));
  };

  const updateItineraryDay = (index: number, field: keyof ItineraryDay, value: string | string[]) => {
    setTour((prev) => {
      const itinerary = [...prev.itinerary];
      itinerary[index] = { ...itinerary[index], [field]: value };
      return { ...prev, itinerary };
    });
  };

  const addItineraryDay = () => {
    setTour((prev) => {
      const nextDay = prev.itinerary.length + 1;
      return {
        ...prev,
        itinerary: [...prev.itinerary, { day: nextDay, title: '', description: '', activities: [], trailTime: '', sleepingAltitude: '', meal: '', accommodation: '' }],
      };
    });
  };

  const removeItineraryDay = (index: number) => {
    setTour((prev) => ({
      ...prev,
      itinerary: prev.itinerary.filter((_, i) => i !== index).map((day, i) => ({ ...day, day: i + 1 })),
    }));
  };

  const updateItineraryActivities = (index: number, value: string) => {
    const activities = value.split('\n').map((s) => s.trim()).filter(Boolean);
    updateItineraryDay(index, 'activities', activities);
  };

  const updateFaq = (index: number, field: keyof FAQ, value: string) => {
    setTour((prev) => {
      const faqs = [...prev.faqs];
      faqs[index] = { ...faqs[index], [field]: value };
      return { ...prev, faqs };
    });
  };

  const addFaq = () => {
    setTour((prev) => ({
      ...prev,
      faqs: [...prev.faqs, { question: '', answer: '' }],
    }));
  };

  const removeFaq = (index: number) => {
    setTour((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((_, i) => i !== index),
    }));
  };

  const updateRouteInfo = (field: keyof RouteInfo, value: string | string[]) => {
    setTour((prev) => ({
      ...prev,
      routeInfo: { ...prev.routeInfo, [field]: value },
    }));
  };

  const updateDepartureInfo = (field: keyof DepartureInfo, value: string | string[]) => {
    setTour((prev) => ({
      ...prev,
      departureInfo: { ...prev.departureInfo, [field]: value },
    }));
  };

  const updateDuration = (field: keyof Duration, value: number | string) => {
    setTour((prev) => ({
      ...prev,
      duration: { ...prev.duration, [field]: field === 'value' ? Number(value) : value },
    }));
  };

  const updatePrice = (field: keyof Price, value: number | string) => {
    setTour((prev) => ({
      ...prev,
      price: { ...prev.price, [field]: field === 'amount' ? Number(value) : value },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);
    setSaveSuccess(false);

    try {
      await adminService.updateTour(tour.id, {
        title: tour.title,
        slug: tour.slug,
        overview: tour.overview,
        highlights: tour.highlights,
        itinerary: tour.itinerary,
        inclusions: tour.inclusions,
        exclusions: tour.exclusions,
        gallery: tour.gallery,
        video: tour.video,
        faqs: tour.faqs,
        routeInfo: tour.routeInfo,
        duration: tour.duration,
        departureInfo: tour.departureInfo,
        price: tour.price,
        discountPercent: tour.discountPercent ?? 0,
        maxAltitude: tour.maxAltitude,
        bestSeason: tour.bestSeason,
        groupSize: tour.groupSize,
        region: tour.region,
        category: tour.category,
        isPopular: tour.isPopular,
        status: tour.status,
        tripGrade: tour.tripGrade,
        country: tour.country,
        activities: tour.activities,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save tour.');
    } finally {
      setSaving(false);
    }
  };

  const totalSlides = tour.gallery.length;

  const goToNext = () => {
    if (totalSlides === 0) return;
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const goToPrev = () => {
    if (totalSlides === 0) return;
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const SectionHeader = ({ title, sectionId }: { title: string; sectionId: string }) => (
    <div className="flex items-center justify-between border-b border-gray-300 pb-2">
      <h2 className="text-2xl font-bold text-navy">{title}</h2>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => toggleSection(sectionId)}
        className="text-text hover:text-text"
      >
        {isEditing(sectionId) ? (
          <><EyeOff className="h-4 w-4 mr-1" /> Preview</>
        ) : (
          <><Edit3 className="h-4 w-4 mr-1" /> Edit</>
        )}
      </Button>
    </div>
  );

  return (
    <article className="min-h-screen bg-gray-50">
      {/* Save Status Bar */}
      <div className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold text-navy">Editing: {tour.title}</h2>
            <Badge variant={tour.status === 'active' ? 'success' : 'secondary'} size="sm">
              {tour.status}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            {saveSuccess && <span className="text-sm font-medium text-green-600">Saved successfully!</span>}
            {saveError && <span className="text-sm font-medium text-red-600">{saveError}</span>}
            <Button onClick={handleSave} disabled={saving} loading={saving}>
              <Save className="h-4 w-4 mr-1" />
              Save Changes
            </Button>
          </div>
        </div>
      </div>

      {/* ========== HERO BANNER / GALLERY ========== */}
      <section className="relative h-[50vh] w-full overflow-hidden bg-black sm:h-[60vh]">
        {totalSlides === 0 ? (
          <div className="flex h-full items-center justify-center bg-white">
            <Mountain className="h-24 w-24 text-text" aria-hidden="true" />
          </div>
        ) : (
          <>
            <div className="relative h-full w-full">
              {tour.gallery.map((image, index) => (
                <div
                  key={index}
                  className={cn(
                    'absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out',
                    index === activeSlide ? 'opacity-100' : 'opacity-0',
                  )}
                  aria-hidden={index !== activeSlide}
                >
                  <Image
                    src={image.url}
                    alt={image.alt || `${tour.title} image ${index + 1}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority={index === 0}
                  />
                </div>
              ))}
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />

            <div className="absolute bottom-0 left-0 right-0 z-10">
              <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
                {tour.duration && (
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-yellow px-3 py-1 text-sm font-semibold text-white shadow-md sm:text-base">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {formatDuration(tour.duration)}
                  </div>
                )}
                <h1 className="max-w-4xl text-xl font-bold text-white drop-shadow-lg sm:text-2xl md:text-3xl lg:text-4xl">
                  {tour.title}
                </h1>
              </div>
            </div>

            {totalSlides > 1 && (
              <>
                <button type="button" onClick={goToPrev}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-3 text-white backdrop-blur-sm transition-all hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:p-3.5"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
                <button type="button" onClick={goToNext}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/30 p-3 text-white backdrop-blur-sm transition-all hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:right-6 sm:p-3.5"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
                <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-2">
                  {tour.gallery.map((_, index) => (
                    <button key={index} type="button"
                      onClick={() => setActiveSlide(index)}
                      aria-label={`Go to image ${index + 1}`}
                      aria-current={index === activeSlide ? 'true' : undefined}
                      className={cn(
                        'h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white',
                        index === activeSlide ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80',
                      )}
                    />
                  ))}
                </div>
                <div className="absolute bottom-4 right-4 z-10 rounded-full bg-yellow px-3 py-1 text-xs font-semibold text-white shadow-md sm:bottom-6 sm:right-6 sm:text-sm">
                  {activeSlide + 1} / {totalSlides}
                </div>
              </>
            )}

            <button type="button"
              onClick={() => setLightboxIndex(activeSlide)}
              className="absolute bottom-4 left-4 z-10 rounded-full bg-white/20 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/30"
              aria-label="View fullscreen"
            >
              View
            </button>
          </>
        )}

        {/* Edit Gallery Overlay */}
        <div className="absolute right-4 top-4 z-20">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toggleSection('gallery')}
            className="bg-white/90 backdrop-blur-sm hover:bg-white"
          >
            {isEditing('gallery') ? <EyeOff className="h-4 w-4 mr-1" /> : <Edit3 className="h-4 w-4 mr-1" />}
            {isEditing('gallery') ? 'Done' : 'Edit Gallery'}
          </Button>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <button type="button" onClick={() => setLightboxIndex(null)}
            className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white transition-colors hover:bg-white/40"
            aria-label="Close gallery"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="relative h-full w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={tour.gallery[lightboxIndex].url}
              alt={tour.gallery[lightboxIndex].alt || `${tour.title} image ${lightboxIndex + 1}`}
              fill className="object-contain" sizes="100vw" priority
            />
          </div>
          <div className="absolute bottom-4 text-sm text-white/70">
            {lightboxIndex + 1} / {totalSlides}
          </div>
        </div>
      )}

      {/* Gallery Editor */}
      {isEditing('gallery') && (
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-navy">Gallery Images</h3>
              <Button size="sm" onClick={addMediaItem}>
                <Plus className="h-4 w-4 mr-1" /> Add Image
              </Button>
            </div>
            <div className="space-y-3">
              {tour.gallery.map((image, index) => (
                <div key={index} className="flex items-start gap-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-200">
                    {image.url ? (
                      <Image src={image.url} alt={image.alt} width={64} height={64} className="object-cover" />
                    ) : (
                      <ImageIcon className="h-6 w-6 text-text" />
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <Input
                      placeholder="Image URL"
                      value={image.url}
                      onChange={(e) => updateMediaItem(index, 'url', e.target.value)}
                      size="sm"
                    />
                    <Input
                      placeholder="Alt text"
                      value={image.alt}
                      onChange={(e) => updateMediaItem(index, 'alt', e.target.value)}
                      size="sm"
                    />
                    <Input
                      placeholder="Caption (optional)"
                      value={image.caption ?? ''}
                      onChange={(e) => updateMediaItem(index, 'caption', e.target.value)}
                      size="sm"
                    />
                  </div>
                  <button type="button"
                    onClick={() => removeMediaItem(index)}
                    className="shrink-0 rounded-lg p-2 text-text hover:bg-red-50 hover:text-red-600 transition-colors"
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========== MAIN CONTENT ========== */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-6">

          {/* ===== SECTION: Basic Info (Title, Slug, Status, Popular) ===== */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Basic Information" sectionId="basic" />
            {isEditing('basic') ? (
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Input label="Title" value={tour.title} onChange={(e) => updateField('title', e.target.value)} />
                <Input label="Slug" value={tour.slug} onChange={(e) => updateField('slug', e.target.value)} />
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">Status</label>
                  <select
                    value={tour.status}
                    onChange={(e) => updateField('status', e.target.value as 'active' | 'inactive')}
                    className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tour.isPopular}
                      onChange={(e) => updateField('isPopular', e.target.checked)}
                      className="h-5 w-5 rounded border-2 border-gray-500 text-text focus:ring-text"
                    />
                    <span className="text-sm font-semibold text-gray-800">Popular tour</span>
                  </label>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div><span className="text-xs font-semibold uppercase text-gray-900">Title</span><p className="text-sm font-medium text-navy">{tour.title}</p></div>
                <div><span className="text-xs font-semibold uppercase text-gray-900">Slug</span><p className="text-sm font-medium text-navy">{tour.slug}</p></div>
                <div><span className="text-xs font-semibold uppercase text-gray-900">Status</span><p className="text-sm font-medium text-navy">{tour.status}</p></div>
                <div><span className="text-xs font-semibold uppercase text-gray-900">Popular</span><p className="text-sm font-medium text-navy">{tour.isPopular ? 'Yes' : 'No'}</p></div>
              </div>
            )}
          </div>

          {/* ===== SECTION: Overview & Quick Info ===== */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Tour Overview" sectionId="overview" />
            {isEditing('overview') ? (
              <div className="mt-4 space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">Overview Text</label>
                  <TiptapEditor
                    content={tour.overview}
                    onChange={(html) => updateField('overview', html)}
                    placeholder="Write a detailed overview of the tour..."
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Duration Value</label>
                    <input
                      type="number"
                      value={tour.duration.value}
                      onChange={(e) => updateDuration('value', e.target.value)}
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Duration Unit</label>
                    <select
                      value={tour.duration.unit}
                      onChange={(e) => updateDuration('unit', e.target.value)}
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    >
                      <option value="hours">Hours</option>
                      <option value="days">Days</option>
                      <option value="nights">Nights</option>
                      <option value="minutes">Minutes</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Max Altitude</label>
                    <input
                      value={tour.maxAltitude}
                      onChange={(e) => updateField('maxAltitude', e.target.value)}
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Best Season</label>
                    <input
                      value={tour.bestSeason}
                      onChange={(e) => updateField('bestSeason', e.target.value)}
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Group Size</label>
                    <input
                      value={tour.groupSize}
                      onChange={(e) => updateField('groupSize', e.target.value)}
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Region</label>
                    <input
                      value={tour.region ?? ''}
                      onChange={(e) => updateField('region', e.target.value)}
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-800">Video URL</label>
                    <input
                      value={tour.video ?? ''}
                      onChange={(e) => updateField('video', e.target.value)}
                      placeholder="YouTube/Vimeo URL"
                      className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div
                  className="prose prose-gray max-w-none text-gray-900 [&_p]:font-medium [&_p]:font-poppins [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-gray-900 [&_p]:mb-2 last:[&_p]:mb-0"
                  dangerouslySetInnerHTML={{ __html: tour.overview }}
                />
                <div className="overflow-hidden rounded-xl bg-gradient-to-br from-text via-white to-yellow shadow-sm">
                  <div className="flex items-center gap-2 border-b border-gray-300 bg-gradient-to-r from-text to-text px-5 py-3">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                      <Compass className="h-4 w-4 text-white" />
                    </div>
                    <h3 className="text-sm font-bold tracking-wide text-white uppercase">Quick Info</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
                    {[
                      { icon: Clock, label: 'Duration', value: formatDuration(tour.duration), color: 'from-blue-500 to-blue-600' },
                      { icon: TrendingUp, label: 'Trip Grade', value: tour.tripGrade, color: 'from-emerald-500 to-emerald-600' },
                      { icon: Flag, label: 'Country', value: tour.country, color: 'from-rose-500 to-rose-600' },
                      { icon: Mountain, label: 'Max Altitude', value: tour.maxAltitude, color: 'from-slate-600 to-slate-700' },
                      { icon: MapPin, label: 'Starts', value: tour.routeInfo.origin, color: 'from-amber-500 to-amber-600' },
                      { icon: MapPin, label: 'Ends', value: tour.routeInfo.destination, color: 'from-orange-500 to-orange-600' },
                      { icon: Compass, label: 'Activities', value: tour.activities, color: 'from-purple-500 to-purple-600' },
                      { icon: Users, label: 'Group Size', value: tour.groupSize, color: 'from-cyan-500 to-cyan-600' },
                      { icon: Calendar, label: 'Best Time', value: tour.bestSeason, color: 'from-pink-500 to-pink-600' },
                    ].map((item) => (
                      <div key={item.label}
                        className="group flex items-center gap-3 rounded-lg border border-gray-500 bg-white p-3 transition-all hover:border-gray-300 hover:shadow-md"
                      >
                        <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm transition-transform group-hover:scale-110', item.color)}>
                          <item.icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-gray-900">{item.label}</p>
                          <p className="truncate text-sm font-bold text-navy">{item.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ===== SECTION: Highlights ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Highlights" sectionId="highlights" />
            {isEditing('highlights') ? (
              <div className="mt-4 space-y-2">
                {tour.highlights.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <GripVertical className="h-4 w-4 shrink-0 text-text" />
                    <input
                      value={item}
                      onChange={(e) => updateArrayItem('highlights', index, e.target.value)}
                      className="flex-1 rounded-lg border-2 border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                    />
                    <button type="button" onClick={() => removeArrayItem('highlights', index)}
                      className="shrink-0 rounded-lg p-2 text-text hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
                <Button size="sm" variant="outline" onClick={() => addArrayItem('highlights')}>
                  <Plus className="h-4 w-4 mr-1" /> Add Highlight
                </Button>
              </div>
            ) : (
              <ul className="mt-4 space-y-2">
                {tour.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-base text-gray-900">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-white" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* ===== SECTION: Cost Details (Inclusions / Exclusions) ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Cost Details" sectionId="cost" />
            {isEditing('cost') ? (
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Price Includes</h3>
                    <Button size="sm" variant="outline" onClick={() => addArrayItem('inclusions')}>
                      <Plus className="h-4 w-4 mr-1" /> Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {tour.inclusions.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <input
                          value={item}
                          onChange={(e) => updateArrayItem('inclusions', index, e.target.value)}
                          className="flex-1 rounded-lg border-2 border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                        />
                        <button type="button" onClick={() => removeArrayItem('inclusions', index)}
                          className="shrink-0 rounded-lg p-2 text-text hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Price Excludes</h3>
                    <Button size="sm" variant="outline" onClick={() => addArrayItem('exclusions')}>
                      <Plus className="h-4 w-4 mr-1" /> Add
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {tour.exclusions.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <input
                          value={item}
                          onChange={(e) => updateArrayItem('exclusions', index, e.target.value)}
                          className="flex-1 rounded-lg border-2 border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                        />
                        <button type="button" onClick={() => removeArrayItem('exclusions', index)}
                          className="shrink-0 rounded-lg p-2 text-text hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-800">Price Amount ($)</label>
                      <input type="number" value={tour.price.amount}
                        onChange={(e) => updatePrice('amount', e.target.value)}
                        className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-800">Currency</label>
                      <input value={tour.price.currency}
                        onChange={(e) => updatePrice('currency', e.target.value)}
                        className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-gray-800">Price Label</label>
                      <input value={tour.price.label ?? ''}
                        onChange={(e) => updatePrice('label', e.target.value)}
                        placeholder="/Person"
                        className="flex w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2.5 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="mb-6">
                  <h3 className="mb-3 text-lg font-semibold text-gray-900">Price Includes</h3>
                  <ul className="space-y-2">
                    {tour.inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-base text-gray-900">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-green-200 bg-green-50">
                          <Check className="h-3 w-3 text-green-600" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 text-lg font-semibold text-gray-900">Price Excludes</h3>
                  <ul className="space-y-2">
                    {tour.exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-base text-gray-900">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-red-200 bg-red-50">
                          <X className="h-3 w-3 text-red-600" strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4 text-sm text-gray-900">
                  Price: {formatPrice(tour.price)}
                </div>
              </div>
            )}
          </div>

          {/* ===== SECTION: Itinerary ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Itinerary" sectionId="itinerary" />
            {isEditing('itinerary') ? (
              <div className="mt-4 space-y-4">
                {tour.itinerary.map((day, index) => (
                  <div key={index} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-sm font-bold text-navy">Day {day.day}</span>
                      <button type="button" onClick={() => removeItineraryDay(index)}
                        className="rounded-lg p-1.5 text-text hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <Input label="Title" value={day.title}
                        onChange={(e) => updateItineraryDay(index, 'title', e.target.value)}
                      />
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-gray-800">Description</label>
                        <TiptapEditor
                          content={day.description}
                          onChange={(html) => updateItineraryDay(index, 'description', html)}
                          placeholder="Describe the day's activities..."
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        <div>
                          <label className="mb-1.5 block text-sm font-semibold text-gray-800">Activities (one per line)</label>
                          <textarea value={(day.activities ?? []).join('\n')}
                            onChange={(e) => updateItineraryActivities(index, e.target.value)}
                            rows={3}
                            className="w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <Input label="Trail Time" value={day.trailTime ?? ''}
                          onChange={(e) => updateItineraryDay(index, 'trailTime', e.target.value)}
                        />
                        <Input label="Sleeping Altitude" value={day.sleepingAltitude ?? ''}
                          onChange={(e) => updateItineraryDay(index, 'sleepingAltitude', e.target.value)}
                        />
                        <Input label="Meal" value={day.meal ?? ''}
                          onChange={(e) => updateItineraryDay(index, 'meal', e.target.value)}
                        />
                        <Input label="Accommodation" value={day.accommodation ?? ''}
                          onChange={(e) => updateItineraryDay(index, 'accommodation', e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <Button size="sm" variant="outline" onClick={addItineraryDay}>
                  <Plus className="h-4 w-4 mr-1" /> Add Day
                </Button>
              </div>
            ) : (
              <div className="mt-4">
                {tour.itinerary.map((day) => (
                  <div key={day.day} className="border-b border-gray-200 py-4 last:border-b-0">
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <span className="inline-flex items-center justify-center rounded-full bg-white px-3 py-1 text-xs font-bold text-white">
                          Day {day.day}
                        </span>
                        <h3 className="mt-2 text-lg font-semibold text-text">{day.title}</h3>
                      </div>
                    </div>
                    <p className="font-medium text-base text-gray-900">{day.description}</p>
                    {day.activities.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {day.activities.map((activity, i) => (
                          <span key={i} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-text">
                            {activity}
                          </span>
                        ))}
                      </div>
                    )}
                    {day.trailTime && (
                      <p className="font-medium mt-1 text-sm text-gray-900"><strong>Trail Time:</strong> {day.trailTime}</p>
                    )}
                    {day.sleepingAltitude && (
                      <p className="font-medium mt-1 text-sm text-gray-900"><strong>Sleeping Altitude:</strong> {day.sleepingAltitude}</p>
                    )}
                    {day.meal && (
                      <p className="font-medium mt-1 text-sm text-gray-900"><strong>Meal:</strong> {day.meal}</p>
                    )}
                    {day.accommodation && (
                      <p className="font-medium mt-1 text-sm text-gray-900"><strong>Accommodation:</strong> {day.accommodation}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ===== SECTION: Route Map ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Route Map" sectionId="route" />
            {isEditing('route') ? (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="Origin" value={tour.routeInfo.origin}
                    onChange={(e) => updateRouteInfo('origin', e.target.value)}
                  />
                  <Input label="Destination" value={tour.routeInfo.destination}
                    onChange={(e) => updateRouteInfo('destination', e.target.value)}
                  />
                  <Input label="Total Distance" value={tour.routeInfo.totalDistance}
                    onChange={(e) => updateRouteInfo('totalDistance', e.target.value)}
                  />
                  <Input label="Total Flight Time" value={tour.routeInfo.totalFlightTime}
                    onChange={(e) => updateRouteInfo('totalFlightTime', e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">Stops (one per line)</label>
                  <textarea
                    value={(tour.routeInfo.stops ?? []).join('\n')}
                    onChange={(e) => updateRouteInfo('stops', e.target.value.split('\n').filter(Boolean))}
                    rows={3}
                    className="w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text">
                    <MapIcon className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {tour.routeInfo.origin} → {tour.routeInfo.destination}
                  </h3>
                </div>
                <div className="flex gap-4 text-sm text-gray-900">
                  <span>Distance: {tour.routeInfo.totalDistance}</span>
                  <span>Flight Time: {tour.routeInfo.totalFlightTime}</span>
                </div>
              </div>
            )}
          </div>

          {/* ===== SECTION: Fix Departure ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Fix Departure" sectionId="departure" />
            {isEditing('departure') ? (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="Frequency" value={tour.departureInfo.frequency}
                    onChange={(e) => updateDepartureInfo('frequency', e.target.value)}
                  />
                  <Input label="Departure Time" value={tour.departureInfo.departureTime}
                    onChange={(e) => updateDepartureInfo('departureTime', e.target.value)}
                  />
                  <Input label="Return Time" value={tour.departureInfo.returnTime ?? ''}
                    onChange={(e) => updateDepartureInfo('returnTime', e.target.value)}
                  />
                  <Input label="Meeting Point" value={tour.departureInfo.meetingPoint}
                    onChange={(e) => updateDepartureInfo('meetingPoint', e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-gray-800">Available Days (one per line)</label>
                  <textarea
                    value={tour.departureInfo.availableDays.join('\n')}
                    onChange={(e) => updateDepartureInfo('availableDays', e.target.value.split('\n').filter(Boolean))}
                    rows={3}
                    className="w-full rounded-lg border-2 border-gray-500 bg-white px-3 py-2 text-sm text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text"
                  />
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <h3 className="text-base font-semibold text-text">Departure Information</h3>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-900">
                  <div><span className="font-semibold">Frequency:</span> {tour.departureInfo.frequency}</div>
                  <div><span className="font-semibold">Departure:</span> {tour.departureInfo.departureTime}</div>
                  {tour.departureInfo.returnTime && (
                    <div><span className="font-semibold">Return:</span> {tour.departureInfo.returnTime}</div>
                  )}
                  <div><span className="font-semibold">Meeting Point:</span> {tour.departureInfo.meetingPoint}</div>
                  <div className="col-span-2">
                    <span className="font-semibold">Available Days:</span>{' '}
                    {tour.departureInfo.availableDays.join(', ')}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* ===== SECTION: Altitude Chart (read-only) ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            <h2 className="border-b border-gray-300 pb-2 text-2xl font-bold text-navy">Altitude Profile</h2>
            <div className="mt-4">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-text">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-gray-900">
                  Maximum Altitude: {tour.maxAltitude}
                </h3>
              </div>
              <p className="font-medium text-sm text-gray-900">
                Sleeping altitude data is derived from the itinerary day entries. Edit the sleeping altitude field in each itinerary day to update this chart.
              </p>
              {tour.itinerary.filter((d) => d.sleepingAltitude).length > 0 ? (
                <div className="mt-4">
                  <div className="flex flex-wrap gap-4">
                    {tour.itinerary.filter((d) => d.sleepingAltitude).map((day) => (
                      <div key={day.day} className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-center">
                        <p className="text-xs font-semibold uppercase text-gray-900">Day {day.day}</p>
                        <p className="text-lg font-bold text-navy">{day.sleepingAltitude}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="font-medium mt-4 text-sm italic text-navy">No sleeping altitude data in itinerary.</p>
              )}
            </div>
          </div>

          {/* ===== SECTION: FAQ ===== */}
          <div className="rounded-xl border border-gray-500 bg-white p-6 shadow-sm">
            {/* eslint-disable-next-line react-hooks/static-components */}
            <SectionHeader title="Frequently Asked Questions" sectionId="faq" />
            {isEditing('faq') ? (
              <div className="mt-4 space-y-4">
                {tour.faqs.map((faq, index) => (
                  <div key={index} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm font-semibold text-navy">
                        <HelpCircle className="h-4 w-4" />
                        Question {index + 1}
                      </span>
                      <button type="button" onClick={() => removeFaq(index)}
                        className="rounded-lg p-1.5 text-text hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="space-y-3">
                      <Input label="Question" value={faq.question}
                        onChange={(e) => updateFaq(index, 'question', e.target.value)}
                      />
                      <div>
                        <label className="mb-1.5 block text-sm font-semibold text-gray-800">Answer</label>
                        <TiptapEditor
                          content={faq.answer}
                          onChange={(html) => updateFaq(index, 'answer', html)}
                          placeholder="Write the answer..."
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <Button size="sm" variant="outline" onClick={addFaq}>
                  <Plus className="h-4 w-4 mr-1" /> Add FAQ
                </Button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {tour.faqs.map((faq, index) => (
                  <details key={index} className="group rounded-lg border border-gray-200">
                    <summary className="flex cursor-pointer items-center justify-between px-4 py-3 text-sm font-medium text-navy hover:bg-gray-50">
                      {faq.question}
                      <ChevronRight className="h-4 w-4 text-text transition-transform group-open:rotate-90" />
                    </summary>
                    <div className="border-t border-gray-200 px-4 py-3 text-sm text-gray-900">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </article>
  );
}
