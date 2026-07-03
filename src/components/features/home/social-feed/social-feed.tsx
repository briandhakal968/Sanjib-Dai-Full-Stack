/**
 * Social Feed — Facebook page and Instagram feed.
 * @module Features/Home/SocialFeed
 * @description Displays a Facebook page card and an Instagram feed card
 * side-by-side, with the actual Facebook Page plugin and Instagram
 * embed iframes. The Facebook iframe is rendered at a large fixed width
 * and scaled down via CSS transform to fully fill the available column.
 */

'use client'

import { type JSX } from 'react'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/config/site'

function FacebookIcon({ className }: { className?: string }): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }): JSX.Element {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookEmbed(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);
  const facebookUrl = siteConfig.socialLinks.facebook;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const NATURAL_WIDTH = 500;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / NATURAL_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden bg-white" style={{ height: 500 * scale }}>
      <iframe
        title="Yakspirit Adventures Facebook Page"
        src={`https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(facebookUrl)}&width=500&height=500&tabs=timeline&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true`}
        style={{
          border: 'none',
          overflow: 'hidden',
          width: '500px',
          height: '500px',
          display: 'block',
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
        }}
        scrolling="no"
        frameBorder="0"
        allowFullScreen
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; unload"
      />
    </div>
  );
}

function InstagramEmbed(): JSX.Element {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);
  const instagramUrl = siteConfig.socialLinks.instagram;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const NATURAL_WIDTH = 540;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / NATURAL_WIDTH);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full overflow-hidden" style={{ height: 500 * scale }}>
      <iframe
        title="Yakspirit Adventures Instagram Feed"
        src={`https://www.instagram.com/${getInstagramHandle(instagramUrl)}/embed`}
        style={{
          border: 'none',
          overflow: 'hidden',
          width: '540px',
          height: '500px',
          display: 'block',
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
        }}
        scrolling="no"
        frameBorder="0"
        allowFullScreen
        loading="lazy"
        allow="unload"
      />
    </div>
  );
}

export function SocialFeed(): JSX.Element {
  const facebookUrl = siteConfig.socialLinks.facebook
  const instagramUrl = siteConfig.socialLinks.instagram

  return (
    <section className="overflow-hidden bg-gray-50 px-4 pt-16 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto w-full max-w-7xl overflow-hidden">
        {/* Section header with horizontal dividers */}
        <div className="mb-8 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4 sm:text-left">
          <div className="hidden h-0.5 flex-1 bg-gradient-to-r from-transparent via-yellow to-yellow sm:block" aria-hidden="true" />
          <h2 className="text-3xl font-extrabold text-navy capitalize sm:text-4xl">
            Follow Us
          </h2>
          <div className="hidden h-0.5 flex-1 bg-gradient-to-l from-transparent via-yellow to-yellow sm:block" aria-hidden="true" />
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-6 overflow-hidden lg:grid-cols-2">
          {/* Facebook Page */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-gray-200 bg-[#1877F2] px-4 py-3 sm:gap-3 sm:px-5 sm:py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1877F2] text-white">
                  <FacebookIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-white">Yakspirit Adventures</div>
                  <div className="text-xs text-white/70">on Facebook</div>
                </div>
              </div>
              <a
                href={facebookUrl}
                target="_blank" rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                Visit
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
            <FacebookEmbed />
          </div>

          {/* Instagram Feed */}
          <div className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-gray-200 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCB045] px-4 py-3 sm:gap-3 sm:px-5 sm:py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#E1306C]">
                  <InstagramIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-white">@yakspiritadventures</div>
                  <div className="text-xs text-white/80">on Instagram</div>
                </div>
              </div>
              <a
                href={instagramUrl}
                target="_blank" rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
              >
                Follow
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
            <InstagramEmbed />
          </div>
        </div>
      </div>
    </section>
  )
}

function getInstagramHandle(url: string): string {
  try {
    const parts = url.replace(/\/$/, '').split('/')
    return parts[parts.length - 1] ?? 'yakspiritadventures'
  } catch {
    return 'yakspiritadventures'
  }
}

SocialFeed.displayName = 'SocialFeed'
