'use client'

import * as AvatarPrimitive from '@radix-ui/react-avatar'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { User } from 'lucide-react'

export const avatarVariants = cva(
  'relative flex shrink-0 overflow-hidden rounded-full',
  {
    variants: {
      size: {
        sm: 'h-8 w-8',
        md: 'h-10 w-10',
        lg: 'h-12 w-12',
        xl: 'h-16 w-16',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }
)

export interface AvatarProps
  extends VariantProps<typeof avatarVariants> {
  /** @description Image source URL */
  src?: string
  /** @description Alt text for the image */
  alt?: string
  /** @description Fallback content (initials or icon) */
  fallback?: string
  /** @description Show online status indicator */
  status?: 'online' | 'offline' | 'away' | 'busy'
  /** @description Additional class names */
  className?: string
}

const statusColors = {
  online: 'bg-green-500',
  offline: 'bg-gray-400',
  away: 'bg-blue-500',
  busy: 'bg-red-500',
}

/**
 * Avatar component built on Radix UI Avatar primitive.
 * Supports image, fallback initials, size variants, and status indicators.
 * Follows WAI-ARIA img role pattern.
 */
export function Avatar({
  src,
  alt = '',
  fallback,
  size = 'md',
  status,
  className,
}: AvatarProps) {
  const initials = fallback || getInitials(alt)

  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      <AvatarPrimitive.Root
        className={cn(avatarVariants({ size }))}
        role="img"
        aria-label={alt || fallback || 'User avatar'}
      >
        <AvatarPrimitive.Image
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
        />
        <AvatarPrimitive.Fallback
          className={cn(
            'flex h-full w-full items-center justify-center rounded-full bg-gray-100 text-gray-600 font-medium',
            size === 'sm' && 'text-xs',
            size === 'md' && 'text-sm',
            size === 'lg' && 'text-base',
            size === 'xl' && 'text-xl'
          )}
          delayMs={600}
        >
          {initials || <User className="h-4 w-4" aria-hidden="true" />}
        </AvatarPrimitive.Fallback>
      </AvatarPrimitive.Root>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-white',
            statusColors[status]
          )}
          aria-label={`Status: ${status}`}
          role="status"
        />
      )}
    </span>
  )
}

Avatar.displayName = 'Avatar'

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(word => word[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
}
