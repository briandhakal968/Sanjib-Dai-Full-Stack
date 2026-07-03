import { type ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { AlertTriangle } from 'lucide-react'
import { Button, type ButtonProps } from '@/components/ui/button'

export interface ErrorStateProps {
  /** @description Error message to display */
  message?: string
  /** @description Action button configuration for retry */
  retry?: {
    label: string
    onClick: () => void
    variant?: ButtonProps['variant']
  }
  /** @description Custom icon */
  icon?: ReactNode
  /** @description Error details shown in dev mode */
  error?: Error | null
  /** @description Additional class names */
  className?: string
}

/**
 * Error state component for displaying errors with optional retry action.
 * In development mode, shows detailed error information.
 */
export function ErrorState({
  message = 'Something went wrong',
  retry,
  icon,
  error,
  className,
}: ErrorStateProps) {
  const isDev = process.env.NODE_ENV === 'development'

  return (
    <div
      className={cn('flex flex-col items-center justify-center py-12 gap-4 text-center', className)}
      role="alert"
      aria-live="assertive"
    >
      <div className="text-red-400" aria-hidden="true">
        {icon || <AlertTriangle className="h-12 w-12" />}
      </div>
      <div className="max-w-sm">
        <h3 className="text-base font-semibold text-gray-900">Error</h3>
        <p className="font-medium mt-1 text-sm text-gray-600">{message}</p>
      </div>
      {retry && (
        <Button
          variant={retry.variant || 'danger'}
          onClick={retry.onClick}
        >
          {retry.label}
        </Button>
      )}
      {isDev && error && (
        <details className="mt-2 w-full max-w-md rounded-lg border border-red-200 bg-red-50 p-3 text-left">
          <summary className="cursor-pointer text-xs font-medium text-red-700">
            Error details
          </summary>
          <pre className="mt-2 overflow-auto text-xs text-red-600 whitespace-pre-wrap">
            {error.name}: {error.message}
            {'\n'}
            {error.stack}
          </pre>
        </details>
      )}
    </div>
  )
}

ErrorState.displayName = 'ErrorState'
