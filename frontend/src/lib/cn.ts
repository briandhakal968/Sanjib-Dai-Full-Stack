/**
 * Class name merging utility for Yakspirit Adventures platform
 * @module Lib/Cn
 * @description Combines clsx for conditional class names with tailwind-merge
 * for intelligent Tailwind CSS class conflict resolution. Standard shadcn/ui pattern.
 */

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges multiple class name values into a single string, intelligently
 * resolving Tailwind CSS class conflicts using tailwind-merge.
 *
 * @param inputs - Class values (strings, objects, arrays) to merge
 * @returns Deduplicated and merged class name string
 *
 * @example
 * cn('px-4', 'py-2', 'px-6') // 'py-2 px-6'
 * cn('text-red-500', isActive && 'text-blue-500') // 'text-blue-500' when isActive is true
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
