'use client';

import { type JSX } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Routes } from '@/constants/routes';
import type { MountainBikingPackage } from '@/data/mountain-biking-data';

export interface MountainBikingCardProps {
  pkg: MountainBikingPackage;
  className?: string;
}

export function MountainBikingCard({ pkg, className }: MountainBikingCardProps): JSX.Element {
  return (
    <Card className={`group flex h-full flex-col overflow-hidden border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${className ?? ''}`}>
      {/* Image */}
      <Link
        href={Routes.MOUNTAIN_BIKING_DETAIL(pkg.slug)}
        className="relative block aspect-[4/3] overflow-hidden"
      >
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="success" size="sm">
            Mountain Biking
          </Badge>
        </div>
        <div className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-sm font-bold text-white backdrop-blur-sm">
          ${pkg.priceUsd.toLocaleString()}
        </div>
      </Link>

      <CardContent className="flex flex-1 flex-col p-4 sm:p-5">
        <Link href={Routes.MOUNTAIN_BIKING_DETAIL(pkg.slug)}>
          <h3 className="text-base font-bold text-navy transition-colors hover:text-[#d9991a] sm:text-lg">
            {pkg.title}
          </h3>
        </Link>

        <p className="font-medium mt-2 line-clamp-2 text-sm text-gray-600">{pkg.shortDescription}</p>

        <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-text" aria-hidden="true" />
            <span>
              {pkg.durationDays} {pkg.durationDays === 1 ? 'day' : 'days'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-text" aria-hidden="true" />
            <span>{pkg.region} Region</span>
          </div>
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-text" aria-hidden="true" />
            <span>Max Altitude: {pkg.maxAltitude}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            <p className="font-medium text-xs text-gray-500">Starting from</p>
            <p className="text-lg font-extrabold text-navy sm:text-xl">${pkg.priceUsd.toLocaleString()}</p>
          </div>
          <Button asChild size="sm">
            <Link href={Routes.MOUNTAIN_BIKING_DETAIL(pkg.slug)}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

MountainBikingCard.displayName = 'MountainBikingCard';
