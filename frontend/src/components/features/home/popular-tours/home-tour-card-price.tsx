/**
 * HomeTourCardPrice — Price overlay rendered inside the tour card image.
 * @module Features/Home/PopularTours/HomeTourCardPrice
 * @description Compact price display with a subtle dark gradient backdrop,
 * positioned in the bottom-left of the tour card image on the home page.
 */

import { type JSX } from 'react'
import { formatPrice } from '@/lib/formatters'
import type { Trek } from '@/types/trek'

export interface HomeTourCardPriceProps {
  tour: Trek
}

export function HomeTourCardPrice({ tour }: HomeTourCardPriceProps): JSX.Element {
  const discountedPrice = tour.discountPercent
    ? tour.price.amount * (1 - tour.discountPercent / 100)
    : null

  return (
    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-navy-900/85 via-navy-900/55 to-transparent px-4 pt-6 pb-3">
      <div className="text-xs font-semibold tracking-widest text-white/80 uppercase">
        From
      </div>
      <div className="mt-0.5 flex items-baseline gap-2">
        {discountedPrice != null ? (
          <>
            <span className="text-lg font-extrabold text-white drop-shadow-md">
              {formatPrice({
                amount: Math.round(discountedPrice),
                currency: tour.price.currency,
                label: '',
              })}
            </span>
            <span className="text-sm font-medium text-white/70 line-through">
              {formatPrice({ amount: tour.price.amount, currency: tour.price.currency, label: '' })}
            </span>
          </>
        ) : (
          <span className="text-lg font-extrabold text-white drop-shadow-md">
            {formatPrice({ amount: tour.price.amount, currency: tour.price.currency, label: '' })}
          </span>
        )}
        {tour.price.label && (
          <span className="text-xs font-medium text-white/80">
            {tour.price.label}
          </span>
        )}
      </div>
    </div>
  )
}
