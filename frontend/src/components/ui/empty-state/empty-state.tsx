import { forwardRef, type ReactNode, type HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { Inbox } from 'lucide-react'
import { Button, type ButtonProps } from '@/components/ui/button'

export const emptyStateVariants = cva(
  'flex flex-col items-center justify-center text-center',
  {
    variants: {
      size: {
        sm: 'py-8 gap-3',
        md: 'py-12 gap-4',
        lg: 'py-16 gap-5',
        xl: 'py-20 gap-6',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface EmptyStateProps
  extends VariantProps<typeof emptyStateVariants> {
  /** @description Icon component to display */
  icon?: ReactNode
  /** @description Main title text */
  title: string
  /** @description Description text */
  description?: string
  /** @description Action button props */
  action?: {
    label: string
    onClick: () => void
    variant?: ButtonProps['variant']
  }
  /** @description Additional class names */
  className?: string
  /** @description Children for custom content */
  children?: ReactNode
}

/**
 * Empty state component for displaying when no data is available.
 * Supports icon, title, description, and an optional action button.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  size = 'md',
  children,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn(emptyStateVariants({ size }), className)} role="status">
      {icon ? (
        <div className="text-gray-300" aria-hidden="true">
          {icon}
        </div>
      ) : (
        <Inbox className="h-12 w-12 text-gray-300" aria-hidden="true" />
      )}
      <div className="max-w-sm">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        {description && (
          <p className="font-medium mt-1 text-sm text-gray-500">{description}</p>
        )}
      </div>
      {action && (
        <Button
          variant={action.variant || 'primary'}
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
      {children}
    </div>
  )
}

EmptyState.displayName = 'EmptyState'
