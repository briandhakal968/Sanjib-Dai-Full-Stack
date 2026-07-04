/**
 * Trekking-style hero section used on all pages except the homepage and the
 * tour detail page (which uses its own full-bleed image slider).
 * @module Components/Layout/TrekkingStyleHero
 * @description 50vh hero with vertically centered heading and mountain
 * silhouette accent. No animations.
 */

import type { JSX, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TrekkingStyleHeroProps {
  title: string;
  backgroundImage: string;
  children?: ReactNode;
  /** Use a smaller title size */
  compact?: boolean;
  /** Use a shorter hero height */
  short?: boolean;
  /** CSS background-position value (e.g. 'center 20%'). Defaults to 'center 10%'. */
  backgroundPosition?: string;
}

export function TrekkingStyleHero({
  title,
  backgroundImage,
  children,
  compact = false,
  short = false,
  backgroundPosition = 'center 10%',
}: TrekkingStyleHeroProps): JSX.Element {
  return (
    <section
      className={cn(
        'relative flex items-center justify-center overflow-hidden',
        short
          ? 'h-[36vh] min-h-[250px] sm:h-[42vh] sm:min-h-[340px]'
          : 'h-[32vh] min-h-[220px] sm:h-[50vh] sm:min-h-[320px]',
      )}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundPosition,
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#031640]/55" />

      {/* Mountain silhouette at bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16">
        <svg
          viewBox="0 0 1440 320"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            fill="rgba(255,255,255,0.08)"
            d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,213.3C672,224,768,224,864,208C960,192,1056,160,1152,154.7C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
          <path
            fill="rgba(255,255,255,0.05)"
            d="M0,256L48,245.3C96,235,192,213,288,202.7C384,192,480,192,576,202.7C672,213,768,235,864,229.3C960,224,1056,192,1152,186.7C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>

      {/* Content - perfectly centered (vertically + horizontally) using transform for precision */}
      <div className="absolute left-1/2 top-1/2 z-10 w-full max-w-7xl -translate-x-1/2 -translate-y-[calc(50%-20px)] px-4 text-center sm:px-6 lg:px-8">
        <h1
          className={cn(
            'font-extrabold leading-tight tracking-tight text-white drop-shadow-md',
            compact
              ? 'text-xl sm:text-2xl lg:text-3xl'
              : 'text-3xl sm:text-4xl lg:text-5xl',
          )}
        >
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
