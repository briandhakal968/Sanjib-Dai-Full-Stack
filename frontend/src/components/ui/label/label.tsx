import { forwardRef, type LabelHTMLAttributes } from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

export const labelVariants = cva(
  'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'text-gray-700',
        error: 'text-red-500',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface LabelProps
  extends LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof labelVariants> {
  /** @description Shows required indicator asterisk */
  required?: boolean
}

/**
 * Label component built on Radix UI Label primitive.
 * Supports required indicator and error state styling.
 * Follows WAI-ARIA label pattern.
 */
export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, variant, required, children, ...props }, ref) => (
    <LabelPrimitive.Root
      ref={ref}
      className={cn(labelVariants({ variant }), className)}
      {...props}
    >
      {children}
      {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
      {required && <span className="sr-only">(required)</span>}
    </LabelPrimitive.Root>
  )
)

Label.displayName = 'Label'
