/**
 * RandomAboutImages — Fetches 4 random images from the public media library
 * (via the tours API) and renders them in the About page image collage.
 * Falls back to local placeholder images if the API is unavailable.
 */
'use client';

import { useEffect, useState, type JSX } from 'react';
import Image from 'next/image';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;
const FALLBACK_IMAGES = [
  '/about/about-image.jpeg',
  '/about/about-main.jpeg',
  '/team/sanjib-1.jpg',
  '/team/sanjib-2.jpg',
  '/team/sanjib-3.jpg',
  '/team/sanjib-4.jpg',
  '/team/sanjib-5.jpg',
  '/team/anisha-1.webp',
  '/team/anisha-2.webp',
  '/team/anisha-3.webp',
];

interface GalleryImage {
  url: string;
  alt?: string;
}

function pickRandom<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function resolveUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http')) return url;
  const base = (API_BASE ?? '').replace(/\/$/, '');
  if (url.startsWith('/')) return `${base}${url}`;
  return `${base}/${url}`;
}

export interface RandomAboutImagesProps {
  count?: number;
  /** Optional list of specific image URLs to use instead of fetching random ones. */
  specificImages?: string[];
}

export function RandomAboutImages({ count = 4, specificImages }: RandomAboutImagesProps): JSX.Element {
  const [images, setImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    let cancelled = false;

    // If specific images are provided, use them directly (no randomness)
    if (specificImages && specificImages.length >= count) {
      const specific: GalleryImage[] = specificImages.slice(0, count).map((url) => ({
        url: resolveUrl(url),
        alt: 'Yakspirit Adventures',
      }));
      setImages(specific);
      return;
    }

    async function load(): Promise<void> {
      try {
        const base = (API_BASE ?? '').replace(/\/$/, '');
        const res = await fetch(`${base}/api/tours?limit=24`, { cache: 'no-store' });
        if (!res.ok) throw new Error('API error');
        const json = await res.json();
        const tours: Array<{ gallery?: Array<{ url: string; alt?: string }> }> = json?.data?.tours ?? [];
        const allGallery: GalleryImage[] = tours.flatMap((t) => t.gallery ?? []);
        const pool: GalleryImage[] = allGallery.length > 0 ? allGallery : FALLBACK_IMAGES.map((u) => ({ url: u, alt: 'Yakspirit Adventures' }));
        const picked = pickRandom(pool, count);
        if (!cancelled) {
          setImages(picked.map((g) => ({ url: resolveUrl(g.url), alt: g.alt })));
        }
      } catch {
        if (!cancelled) {
          setImages(pickRandom(FALLBACK_IMAGES, count).map((u) => ({ url: u, alt: 'Yakspirit Adventures' })));
        }
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [count, specificImages]);

  if (images.length === 0) {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-gray-200" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-4 lg:grid-cols-2 lg:grid-rows-2 lg:gap-5">
      {/* Top-left — square (1:1) — main diagonal */}
      <div className="relative overflow-hidden rounded-2xl shadow-md aspect-square lg:aspect-square">
        <Image
          src={images[1].url}
          alt={images[1].alt ?? 'Yakspirit Adventures'}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
          unoptimized
        />
      </div>

      {/* Top-right — landscape (4:3) — anti-diagonal, aligned to bottom of first row */}
      <div className="relative self-end overflow-hidden rounded-2xl shadow-md aspect-[4/3] lg:aspect-[4/3]">
        <Image
          src={images[3].url}
          alt={images[3].alt ?? 'Yakspirit Adventures'}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
          unoptimized
        />
      </div>

      {/* Bottom-left — first image, landscape (4:3) — at the bottom, anti-diagonal */}
      <div className="relative overflow-hidden rounded-2xl shadow-lg aspect-[4/3] lg:aspect-[4/3]">
        <Image
          src={images[0].url}
          alt={images[0].alt ?? 'Yakspirit Adventures'}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
          unoptimized
        />
      </div>

      {/* Bottom-right — square (1:1) — main diagonal */}
      <div className="relative overflow-hidden rounded-2xl shadow-md aspect-square lg:aspect-square">
        <Image
          src={images[2].url}
          alt={images[2].alt ?? 'Yakspirit Adventures'}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
          unoptimized
        />
      </div>
    </div>
  );
}

RandomAboutImages.displayName = 'RandomAboutImages';
