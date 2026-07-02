'use client'

import { forwardRef, type ReactNode } from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { cn } from '@/lib/cn'
import { Check } from 'lucide-react'

export interface CheckboxProps {
  /** @description Checkbox id (for label association) */
  id?: string
  /** @description Whether checkbox is checked */
  checked?: boolean | 'indeterminate'
  /** @description Callback when checked state changes */
  onCheckedChange?: (checked: boolean | 'indeterminate') => void
  /** @description Label content displayed next to checkbox */
  label?: ReactNode
  /** @description Error message */
  error?: string
  /** @description Whether checkbox is disabled */
  disabled?: boolean
  /** @description Whether field is required */
  required?: boolean
  /** @description HTML name attribute */
  name?: string
  /** @description Additional class names */
  className?: string
  /** @description Additional class names for the label */
  labelClassName?: string
}

/**
 * Checkbox component built on Radix UI Checkbox primitive.
 * Supports checked, indeterminate, and disabled states with label and error text.
 * Follows WAI-ARIA checkbox pattern (role="checkbox", aria-checked).
 */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  ({ id, checked, onCheckedChange, label, labelClassName, error, disabled, required, name, className }, ref) => (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <CheckboxPrimitive.Root
          ref={ref}
          id={id}
          name={name}
          checked={checked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          required={required}
          className={cn(
            'flex h-4 w-4 shrink-0 items-center justify-center rounded border border-gray-300 bg-white transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600',
            error && 'border-red-500 data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600',
            className
          )}
          role="checkbox"
          aria-checked={checked === 'indeterminate' ? 'mixed' : !!checked}
          aria-invalid={!!error || undefined}
          aria-required={required || undefined}
          aria-label={typeof label === 'string' ? label : undefined}
          tabIndex={0}
        >
          <CheckboxPrimitive.Indicator className="flex items-center justify-center text-white">
            {checked === 'indeterminate' ? (
              <span className="h-2 w-2 rounded-sm bg-current" />
            ) : (
              <Check className="h-3 w-3" strokeWidth={3} />
            )}
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label && (
          <label
            htmlFor={id}
            className={cn(
              'text-sm text-gray-700 select-none',
              labelClassName,
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            {label}
            {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
          </label>
        )}
      </div>
      {error && (
        <p className="font-medium text-xs text-red-500" role="alert">{error}</p>
      )}
    </div>
  )
)

Checkbox.displayName = 'Checkbox'
