'use client'

import { forwardRef, useState, useCallback, useMemo, type ReactNode } from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { cn } from '@/lib/cn'
import { ChevronDown, ChevronUp, Check, Search, X } from 'lucide-react'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectGroup {
  label: string
  items: SelectOption[]
}

export interface SelectProps {
  /** @description Current value */
  value?: string
  /** @description Callback when value changes */
  onValueChange?: (value: string) => void
  /** @description Array of options or option groups */
  options: SelectOption[] | SelectGroup[]
  /** @description Label text displayed above select */
  label?: string
  /** @description Placeholder text when no value selected */
  placeholder?: string
  /** @description Error message */
  error?: string
  /** @description Whether select is disabled */
  disabled?: boolean
  /** @description Whether select is in loading state */
  loading?: boolean
  /** @description Enable search/filter functionality */
  searchable?: boolean
  /** @description Maximum height of dropdown (px) */
  maxHeight?: number
  /** @description Additional class names */
  className?: string
  /** @description id for accessibility */
  id?: string
}

/**
 * Select component built on Radix UI Select primitive.
 * Supports searchable filtering, option groups, error states, and keyboard navigation.
 */
export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  ({ value, onValueChange, options, label, placeholder = 'Select option...', error, disabled, loading, searchable = false, maxHeight = 280, className, id }, ref) => {
    const [open, setOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')

    const hasGroups = options.length > 0 && 'items' in options[0]
    const flatOptions = useMemo(() => {
      if (hasGroups) {
        return (options as SelectGroup[]).flatMap(g => g.items)
      }
      return options as SelectOption[]
    }, [options, hasGroups])

    const filteredOptions = useMemo(() => {
      if (!searchable || !searchQuery) return options
      const q = searchQuery.toLowerCase()
      if (hasGroups) {
        return (options as SelectGroup[])
          .map(group => ({
            ...group,
            items: group.items.filter(item => item.label.toLowerCase().includes(q)),
          }))
          .filter(group => group.items.length > 0)
      }
      return (options as SelectOption[]).filter(item => item.label.toLowerCase().includes(q))
    }, [options, searchQuery, searchable, hasGroups])

    const handleOpenChange = useCallback((o: boolean) => {
      setOpen(o)
      if (!o) setSearchQuery('')
    }, [])

    const selectedLabel = value
      ? flatOptions.find(o => o.value === value)?.label || placeholder
      : placeholder

    return (
      <div className="w-full">
        {label && (
          <label className="mb-1.5 block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <SelectPrimitive.Root
          value={value}
          onValueChange={onValueChange}
          open={open}
          onOpenChange={handleOpenChange}
          disabled={disabled || loading}
        >
          <SelectPrimitive.Trigger
            ref={ref}
            id={id}
            className={cn(
              'flex h-10 w-full items-center justify-between rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50',
              error && 'border-red-500 focus:ring-red-500',
              !value && 'text-gray-400',
              className
            )}
            aria-invalid={!!error || undefined}
            aria-label={label || placeholder}
          >
            <span className="truncate">
              {loading ? 'Loading...' : selectedLabel}
            </span>
            <SelectPrimitive.Icon asChild>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </SelectPrimitive.Icon>
          </SelectPrimitive.Trigger>

          <SelectPrimitive.Portal>
            <SelectPrimitive.Content
              className="relative z-50 min-w-[8rem] overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0"
              style={{ maxHeight }}
              position="popper"
              sideOffset={4}
            >
              {searchable && (
                <div className="border-b border-gray-200 p-2">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Search..."
                      className="w-full rounded-md border border-gray-200 py-1.5 pl-8 pr-8 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                      aria-label="Search options"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        aria-label="Clear search"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              )}
              <SelectPrimitive.ScrollUpButton className="flex cursor-default items-center justify-center py-1 text-gray-400">
                <ChevronUp className="h-4 w-4" />
              </SelectPrimitive.ScrollUpButton>
              <SelectPrimitive.Viewport className="p-1">
                {renderOptions(filteredOptions, hasGroups)}
              </SelectPrimitive.Viewport>
              <SelectPrimitive.ScrollDownButton className="flex cursor-default items-center justify-center py-1 text-gray-400">
                <ChevronDown className="h-4 w-4" />
              </SelectPrimitive.ScrollDownButton>
            </SelectPrimitive.Content>
          </SelectPrimitive.Portal>
        </SelectPrimitive.Root>
        {error && (
          <p className="font-medium mt-1.5 text-xs text-red-500" role="alert">{error}</p>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'

function renderOptions(options: SelectOption[] | SelectGroup[], hasGroups: boolean) {
  if (hasGroups) {
    return (options as SelectGroup[]).map((group, i) => (
      <SelectPrimitive.Group key={group.label}>
        {i > 0 && <SelectPrimitive.Separator className="my-1 h-px bg-gray-200" />}
        <SelectPrimitive.Label className="px-2 py-1.5 text-xs font-semibold text-gray-500">
          {group.label}
        </SelectPrimitive.Label>
        {group.items.map(item => (
          <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
            {item.label}
          </SelectItem>
        ))}
      </SelectPrimitive.Group>
    ))
  }
  return (options as SelectOption[]).map(item => (
    <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
      {item.label}
    </SelectItem>
  ))
}

function SelectItem({ value, disabled, children }: { value: string; disabled?: boolean; children: ReactNode }) {
  return (
    <SelectPrimitive.Item
      value={value}
      disabled={disabled}
      className={cn(
        'relative flex cursor-default select-none items-center rounded-md px-8 py-2 text-sm text-gray-900 outline-none transition-colors focus:bg-blue-50 focus:text-blue-700 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[state=checked]:bg-blue-50',
        'data-[highlighted]:bg-blue-50 data-[highlighted]:text-blue-700'
      )}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="h-4 w-4 text-blue-600" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}
