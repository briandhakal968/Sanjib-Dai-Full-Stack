import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { Loader2 } from 'lucide-react'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-gray-900 text-white hover:bg-gray-800',
        primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm',
        secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200',
        outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50',
        ghost: 'text-gray-700 hover:bg-gray-100',
        danger: 'bg-red-600 text-white hover:bg-red-700 shadow-sm',
        link: 'text-blue-600 underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
        xl: 'h-14 px-8 text-lg',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** @description When true, renders child element instead of <button> */
  asChild?: boolean
  /** @description Shows loading spinner and disables button */
  loading?: boolean
  /** @description Icon element rendered before text */
  leftIcon?: ReactNode
  /** @description Icon element rendered after text */
  rightIcon?: ReactNode
}

/** 
 * Button component with support for variants, sizes, loading state, icons, and asChild composition.
 * Follows WAI-ARIA button pattern with full keyboard accessibility.
 * 
 * @example
 * <Button variant="primary" size="lg" loading>Submit</Button>
 * <Button leftIcon={<Search />}>Search</Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, leftIcon, rightIcon, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'

    // `Slot` requires a single React element child. When rendering as another
    // element, skip the icon wrappers so the child element is passed through
    // unchanged. Callers that need icons inside an `asChild` button can place
    // them directly inside the child element (e.g. a Next.js Link).
    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size, className }))}
          role="button"
          aria-disabled={disabled || loading || undefined}
          aria-busy={loading || undefined}
          tabIndex={disabled ? -1 : 0}
          {...props}
        >
          {children}
        </Comp>
      )
    }

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        disabled={disabled || loading}
        role="button"
        aria-disabled={disabled || loading || undefined}
        aria-busy={loading || undefined}
        tabIndex={disabled ? -1 : 0}
        {...props}
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : leftIcon ? (
          <span className="shrink-0" aria-hidden="true">{leftIcon}</span>
        ) : null}
        {children}
        {!loading && rightIcon && (
          <span className="shrink-0" aria-hidden="true">{rightIcon}</span>
        )}
      </Comp>
    )
  }
)

Button.displayName = 'Button'
