/**
 * Blog search component with debounced input
 * @module Components/Features/Blog/BlogSearch
 * @description Search input with icon, debounced query handling,
 * and optional results dropdown or inline results display.
 * Handles empty and loading states.
 */

'use client';

import { useState, useEffect, useRef, useCallback, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Input } from '@/components/ui/input';
import { EmptyState } from '@/components/ui/empty-state';
import { Search, Loader2 } from 'lucide-react';

export interface BlogSearchProps {
  /** @description Current search value */
  value: string;
  /** @description Callback when value changes */
  onChange: (value: string) => void;
  /** @description Callback when search is submitted/confirmed */
  onSearch?: (query: string) => void;
  /** @description Whether search results are loading */
  isLoading?: boolean;
  /** @description Whether no results were found */
  hasNoResults?: boolean;
  /** @description No results message */
  noResultsMessage?: string;
  /** @description Debounce delay in ms (default: 300) */
  debounceMs?: number;
  /** @description Additional class names */
  className?: string;
  /** @description Placeholder text */
  placeholder?: string;
}

/**
 * Blog search input with debounced value updates.
 * Tracks internal state while debouncing and calls onChange only
 * after the user stops typing.
 */
export function BlogSearch({
  value,
  onChange,
  onSearch,
  isLoading = false,
  hasNoResults = false,
  noResultsMessage = 'No posts found. Try a different search term.',
  debounceMs = 300,
  className,
  placeholder = 'Search articles...',
}: BlogSearchProps): ReactNode {
  const [localValue, setLocalValue] = useState(value);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync external value changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>): void => {
      const newValue = e.target.value;
      setLocalValue(newValue);

      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      debounceRef.current = setTimeout(() => {
        onChange(newValue);
        onSearch?.(newValue);
      }, debounceMs);
    },
    [onChange, onSearch, debounceMs],
  );

  const handleClear = useCallback((): void => {
    setLocalValue('');
    onChange('');
    onSearch?.('');
  }, [onChange, onSearch]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === 'Enter') {
        if (debounceRef.current) {
          clearTimeout(debounceRef.current);
        }
        onChange(localValue);
        onSearch?.(localValue);
      }
    },
    [localValue, onChange, onSearch],
  );

  return (
    <div className={cn('space-y-4', className)}>
      <div className="relative">
        <Input
          id="blog-search-input"
          type="search"
          placeholder={placeholder}
          value={localValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onClear={handleClear}
          clearable
          leftIcon={isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
          aria-label="Search blog articles"
          role="searchbox"
        />
      </div>

      {/* Search results state */}
      {hasNoResults && localValue.trim() && !isLoading && (
        <EmptyState
          icon={<Search className="h-8 w-8" />}
          title="No results"
          description={noResultsMessage}
          size="sm"
        />
      )}
    </div>
  );
}
