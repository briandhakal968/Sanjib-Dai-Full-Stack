import { forwardRef, useState, type TextareaHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'

export const textareaVariants = cva(
  'flex w-full rounded-lg border-2 border-gray-400 bg-white px-3 py-2 text-gray-950 placeholder:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-text disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus-visible:ring-red-500',
  {
    variants: {
      size: {
        sm: 'text-xs min-h-[60px]',
        md: 'text-sm min-h-[80px]',
        lg: 'text-base min-h-[100px]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  /** @description Label text displayed above textarea */
  label?: string
  /** @description Error message displayed below textarea */
  error?: string
  /** @description Helper text displayed below textarea */
  helperText?: string
  /** @description Shows required indicator */
  required?: boolean
  /** @description Whether textarea is resizable */
  resizable?: boolean
  /** @description Show character count */
  showCharCount?: boolean
  /** @description Maximum character count */
  maxLength?: number
}

/**
 * Textarea component with label, error, helper text, character count, and resizable option.
 * Follows WAI-ARIA textbox pattern with proper error state handling.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, label, error, helperText, required, resizable = true, showCharCount, maxLength, value, ...props }, ref) => {
    const charCount = typeof value === 'string' ? value.length : 0

    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            {label}
            {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
            {required && <span className="sr-only">(required)</span>}
          </label>
        )}
        <textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={cn(
            textareaVariants({ size }),
            !resizable && 'resize-none',
            error && 'border-red-500 focus-visible:ring-red-500',
            className
          )}
          aria-invalid={!!error || undefined}
          aria-describedby={
            error ? `${props.id}-error` : helperText ? `${props.id}-helper` : undefined
          }
          required={required}
          disabled={props.disabled}
          {...props}
        />
        <div className="mt-1.5 flex items-center justify-between">
          <div>
            {error && (
              <p id={`${props.id}-error`} className="font-medium text-xs text-red-500" role="alert">
                {error}
              </p>
            )}
            {helperText && !error && (
              <p id={`${props.id}-helper`} className="font-medium text-xs text-gray-500">
                {helperText}
              </p>
            )}
          </div>
          {showCharCount && maxLength && (
            <p className={cn(
              'text-xs',
              charCount >= maxLength ? 'text-red-500' : 'text-gray-400'
            )} aria-live="polite">
              {charCount}/{maxLength}
            </p>
          )}
        </div>
      </div>
    )
  }
)

Textarea.displayName = 'Textarea'
