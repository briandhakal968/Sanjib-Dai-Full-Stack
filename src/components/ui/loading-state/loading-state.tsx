import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { Loader2 } from 'lucide-react'

export const loadingVariants = cva(
  'flex items-center justify-center',
  {
    variants: {
      variant: {
        spinner: 'text-blue-600',
        'full-page': 'fixed inset-0 z-50 flex-col gap-3 bg-white/80 backdrop-blur-sm',
        inline: 'inline-flex text-blue-600',
        skeleton: 'w-full flex-col gap-3',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
        xl: '',
      },
    },
    defaultVariants: {
      variant: 'spinner',
      size: 'md',
    },
  }
)

const spinnerSizes = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8',
  xl: 'h-12 w-12',
}

export interface LoadingStateProps
  extends VariantProps<typeof loadingVariants> {
  /** @description Optional label text shown below the spinner */
  label?: string
  /** @description For skeleton variant: number of skeleton items (deprecated, kept for compatibility) */
  skeletonCount?: number
  /** @description For skeleton variant: type of skeleton layout (deprecated, kept for compatibility) */
  skeletonType?: 'text' | 'card' | 'table'
  /** @description Additional class names */
  className?: string
}

/**
 * Loading state component with spinner, full-page overlay, inline, and skeleton variants.
 * Follows WAI-ARIA: role="status" and aria-live="polite" for screen readers.
 */
export function LoadingState({
  variant = 'spinner',
  size = 'md',
  label,
  className,
}: LoadingStateProps) {
  if (variant === 'skeleton') {
    return (
      <div className={cn(loadingVariants({ variant: 'spinner' }), className)} role="status" aria-live="polite">
        <Loader2 className={cn('animate-spin', spinnerSizes[size || 'md'])} aria-hidden="true" />
        {label && <span className="text-sm text-gray-500">{label}</span>}
        <span className="sr-only">Loading...</span>
      </div>
    )
  }

  return (
    <div
      className={cn(loadingVariants({ variant }), className)}
      role="status"
      aria-live="polite"
    >
      <Loader2
        className={cn('animate-spin', spinnerSizes[size || 'md'])}
        aria-hidden="true"
      />
      {label && (
        <span className="text-sm text-gray-500">{label}</span>
      )}
      <span className="sr-only">Loading...</span>
    </div>
  )
}

LoadingState.displayName = 'LoadingState'
