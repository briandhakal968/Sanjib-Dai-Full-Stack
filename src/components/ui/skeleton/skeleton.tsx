import { forwardRef, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

export const skeletonVariants = cva(
  'animate-pulse bg-gray-200',
  {
    variants: {
      variant: {
        text: 'h-4 w-full rounded',
        circular: 'rounded-full',
        rectangular: 'rounded-lg',
        card: 'rounded-xl h-48 w-full',
      },
    },
    defaultVariants: {
      variant: 'text',
    },
  }
)

export interface SkeletonProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof skeletonVariants> {
  /** @description Width of skeleton (e.g. '100%', '200px') */
  width?: string | number
  /** @description Height of skeleton (e.g. '16px', '2rem') */
  height?: string | number
}

/**
 * Skeleton loading placeholder with pulse animation.
 * Supports text, circular, rectangular, and card variants.
 * Follows WAI-ARIA: set aria-busy on parent container.
 */
export const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant, width, height, style, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(skeletonVariants({ variant }), className)}
      style={{
        ...(width ? { width } : {}),
        ...(height ? { height } : {}),
        ...(variant === 'circular' && !width ? { width: height || '2.5rem' } : {}),
        ...style,
      }}
      aria-hidden="true"
      {...props}
    />
  )
)

Skeleton.displayName = 'Skeleton'

export interface SkeletonTextProps {
  /** @description Number of lines */
  lines?: number
  /** @description Additional class names */
  className?: string
}

/**
 * Composed skeleton block that renders multiple text lines.
 * Last line is shorter for a natural look.
 */
export function SkeletonText({ lines = 3, className }: SkeletonTextProps) {
  return (
    <div className={cn('flex flex-col gap-2', className)} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          className={i === lines - 1 ? 'w-3/4' : 'w-full'}
        />
      ))}
    </div>
  )
}

SkeletonText.displayName = 'SkeletonText'

export interface SkeletonCardProps {
  /** @description Additional class names */
  className?: string
}

/**
 * Composed skeleton block that simulates a card layout with image and text blocks.
 */
export function SkeletonCard({ className }: SkeletonCardProps) {
  return (
    <div className={cn('rounded-xl border border-gray-200 p-5', className)} aria-hidden="true">
      <Skeleton variant="rectangular" className="mb-4 h-40 w-full" />
      <SkeletonText lines={2} />
    </div>
  )
}

SkeletonCard.displayName = 'SkeletonCard'

export interface SkeletonTableProps {
  /** @description Number of rows */
  rows?: number
  /** @description Number of columns */
  columns?: number
  /** @description Additional class names */
  className?: string
}

/**
 * Composed skeleton block that simulates a table layout with header and rows.
 */
export function SkeletonTable({ rows = 5, columns = 4, className }: SkeletonTableProps) {
  return (
    <div className={cn('space-y-3', className)} aria-hidden="true">
      <div className="flex gap-4">
        {Array.from({ length: columns }).map((_, i) => (
          <Skeleton key={i} variant="text" className="h-5" style={{ flex: 1 }} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div key={rowIdx} className="flex gap-4">
          {Array.from({ length: columns }).map((_, colIdx) => (
            <Skeleton
              key={colIdx}
              variant="text"
              className="h-4"
              style={{ flex: colIdx === 0 ? 1.5 : 1 }}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

SkeletonTable.displayName = 'SkeletonTable'
