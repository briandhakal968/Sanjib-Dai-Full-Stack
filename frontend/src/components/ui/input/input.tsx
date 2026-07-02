import { forwardRef, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { Eye, EyeOff, X } from 'lucide-react'

export const inputVariants = cva(
  'flex w-full rounded-lg border border-gray-500 bg-white text-gray-950 placeholder:opacity-100 placeholder:text-gray-600 transition-colors focus-visible:outline-none focus-visible:border-gray-300 hover:border-gray-600 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 aria-[invalid=true]:border-red-500',
  {
    variants: {
      size: {
        sm: 'h-8 px-2.5 text-xs',
        md: 'h-10 px-3 text-sm',
        lg: 'h-12 px-4 text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /** @description Label text displayed above input */
  label?: string
  /** @description Error message displayed below input */
  error?: string
  /** @description Helper text displayed below input */
  helperText?: string
  /** @description Shows required indicator */
  required?: boolean
  /** @description Icon rendered on the left side */
  leftIcon?: ReactNode
  /** @description Icon rendered on the right side */
  rightIcon?: ReactNode
  /** @description Shows clear button when input has value */
  clearable?: boolean
  /** @description Callback when clear button is clicked */
  onClear?: () => void
  /** @description Size variant */
  size?: 'sm' | 'md' | 'lg'
  /** @description Additional class names for the label element */
  labelClassName?: string
}

/**
 * Input component with label, error, helper text, icons, clearable, and password toggle support.
 * Follows WAI-ARIA input pattern with proper error state handling.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, label, labelClassName, error, helperText, required, leftIcon, rightIcon, clearable, onClear, type: typeProp, value, onChange, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false)
    const [hasValue, setHasValue] = useState(!!value)

    const isPassword = typeProp === 'password'
    const type = isPassword && showPassword ? 'text' : typeProp

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(!!e.target.value)
      onChange?.(e)
    }

    const handleClear = () => {
      onClear?.()
      setHasValue(false)
    }

    return (
      <div className="w-full">
        {label && (
          <label className={cn("mb-1.5 block text-sm font-semibold text-gray-800", labelClassName)}>
            {label}
            {required && <span className="ml-0.5 text-red-500" aria-hidden="true">*</span>}
            {required && <span className="sr-only">(required)</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500" aria-hidden="true">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            value={value}
            onChange={handleChange}
            className={cn(
              inputVariants({ size }),
              leftIcon && 'pl-10',
              (rightIcon || clearable || isPassword) && 'pr-10',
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
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 gap-1">
            {isPassword && (
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            )}
            {clearable && hasValue && !isPassword && (
              <button
                type="button"
                onClick={handleClear}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
                aria-label="Clear input"
                tabIndex={-1}
              >
                <X className="h-4 w-4" />
              </button>
            )}
            {rightIcon && !isPassword && !clearable && (
              <span className="text-gray-500" aria-hidden="true">{rightIcon}</span>
            )}
          </div>
        </div>
        {error && (
          <p id={`${props.id}-error`} className="mt-1.5 text-xs font-medium text-red-600" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${props.id}-helper`} className="font-medium mt-1.5 text-xs text-gray-600">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
