import { forwardRef } from 'react'
import * as SeparatorPrimitive from '@radix-ui/react-separator'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

export const separatorVariants = cva('shrink-0 bg-gray-200', {
  variants: {
    variant: {
      solid: 'bg-gray-200',
      dashed: 'bg-transparent border border-dashed border-gray-300',
    },
    orientation: {
      horizontal: 'h-px w-full',
      vertical: 'h-full w-px',
    },
  },
  defaultVariants: {
    variant: 'solid',
    orientation: 'horizontal',
  },
})

export interface SeparatorProps
  extends VariantProps<typeof separatorVariants> {
  /** @description Additional class names */
  className?: string
  /** @description Whether separator is decorative (default: true) */
  decorative?: boolean
}

/**
 * Separator component built on Radix UI Separator primitive.
 * Supports horizontal and vertical orientations with solid and dashed variants.
 * Follows WAI-ARIA separator pattern (role="separator").
 */
export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, variant, orientation: orientationProp, decorative = true, ...props }, ref) => {
    const orientation = orientationProp ?? 'horizontal'
    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cn(separatorVariants({ variant, orientation }), className)}
        role="separator"
        aria-orientation={orientation}
        {...props}
      />
    )
  }
)

Separator.displayName = 'Separator'
