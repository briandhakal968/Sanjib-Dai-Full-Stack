'use client'

import { forwardRef, createContext, useContext, useId, type ReactNode, type ComponentPropsWithoutRef, type HTMLAttributes } from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'
import { Slot } from '@radix-ui/react-slot'
import { cn } from '@/lib/cn'
import { Label } from '@/components/ui/label'

interface FormFieldContextValue {
  name: string
  error?: string
  id: string
}

const FormFieldContext = createContext<FormFieldContextValue | null>(null)

export interface FormFieldProps {
  /** @description Field name (maps to form state) */
  name: string
  /** @description Error message for this field */
  error?: string
  /** @description Field children (FormItem, FormLabel, FormControl, etc.) */
  children: ReactNode
}

/**
 * Form field wrapper that provides context for child components.
 * Designed to work with React Hook Form's useForm.
 */
export function FormField({ name, error, children }: FormFieldProps) {
  const id = useId()

  return (
    <FormFieldContext.Provider value={{ name, error, id }}>
      {children}
    </FormFieldContext.Provider>
  )
}

FormField.displayName = 'FormField'

export type FormItemProps = HTMLAttributes<HTMLDivElement>

export const FormItem = forwardRef<HTMLDivElement, FormItemProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('space-y-1.5', className)} {...props} />
  )
)

FormItem.displayName = 'FormItem'

export interface FormLabelProps extends ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
  /** @description Shows required indicator */
  required?: boolean
}

export const FormLabel = forwardRef<HTMLLabelElement, FormLabelProps>(
  ({ className, required, ...props }, ref) => {
    const field = useContext(FormFieldContext)

    return (
      <Label
        ref={ref}
        className={cn(field?.error && 'text-red-500', className)}
        variant={field?.error ? 'error' : 'default'}
        required={required}
        htmlFor={field?.id}
        {...props}
      />
    )
  }
)

FormLabel.displayName = 'FormLabel'

export interface FormControlProps {
  /** @description The form control element */
  children: ReactNode
}

/**
 * FormControl wraps the input/select/textarea and passes through error state via aria attributes.
 */
export function FormControl({ children }: FormControlProps) {
  const field = useContext(FormFieldContext)

  return (
    <Slot
      aria-invalid={!!field?.error || undefined}
      aria-describedby={field?.error ? `${field?.id}-error` : undefined}
      id={field?.id}
    >
      {children}
    </Slot>
  )
}

FormControl.displayName = 'FormControl'

export interface FormDescriptionProps {
  /** @placement Description text */
  children: ReactNode
  /** @description Additional class names */
  className?: string
}

export const FormDescription = forwardRef<HTMLParagraphElement, FormDescriptionProps>(
  ({ className, children, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-xs text-gray-500', className)}
      {...props}
    >
      {children}
    </p>
  )
)

FormDescription.displayName = 'FormDescription'

export interface FormMessageProps {
  /** @description Custom error message (overrides context error) */
  children?: ReactNode
  /** @description Additional class names */
  className?: string
}

export const FormMessage = forwardRef<HTMLParagraphElement, FormMessageProps>(
  ({ className, children, ...props }, ref) => {
    const field = useContext(FormFieldContext)

    if (!field?.error && !children) return null

    return (
      <p
        ref={ref}
        id={field?.id ? `${field.id}-error` : undefined}
        className={cn('text-xs text-red-500', className)}
        role="alert"
        {...props}
      >
        {children || field?.error}
      </p>
    )
  }
)

FormMessage.displayName = 'FormMessage'
