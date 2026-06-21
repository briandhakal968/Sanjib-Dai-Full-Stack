/**
 * Search state management store using Zustand
 * @module Store/SearchStore
 */

import { create } from 'zustand';
import type { TrekSearchParams, TrekListResponse } from '@/types/trek';
import { trekService } from '@/services/endpoints/trekking';
import { errorHandler } from '@/services/error-handler';

/** Supported search type categories */
export type SearchType = 'helis';

/** Union type of all possible search parameters across service types */
export type SearchParams = TrekSearchParams | Record<string, never>;

/** Union type of all possible search results */
export type SearchResults = TrekListResponse | null;

/** A saved recent search entry with metadata */
export interface RecentSearch {
  /** The search type category */
  type: SearchType;
  /** The search parameters used */
  params: SearchParams;
  /** Timestamp of when the search was executed */
  timestamp: number;
  /** Optional human-readable label summarizing the search */
  label: string;
}

/** Maximum number of recent searches to retain */
const MAX_RECENT_SEARCHES = 10;

/** Filter configuration applied on top of search results */
export interface SearchFilters {
  /** Minimum price filter */
  minPrice?: number;
  /** Maximum price filter */
  maxPrice?: number;
  /** Rating filter */
  rating?: number;
  /** Availability filter */
  availableOnly?: boolean;
  [key: string]: unknown;
}

/** Interface defining the search slice of the global state */
export interface SearchState {
  /** The currently active search type category */
  searchType: SearchType;
  /** The current search parameters */
  searchParams: SearchParams;
  /** The most recent search results */
  results: SearchResults;
  /** Whether a search operation is in progress */
  isLoading: boolean;
  /** Human-readable error message from the last failed search */
  error: string | null;
  /** Active filters applied to the search results */
  filters: SearchFilters;
  /** List of recent searches with metadata */
  recentSearches: RecentSearch[];
}

/** Interface defining all actions available on the search store */
export interface SearchActions {
  /**
    * Sets the active search type category.
    * Clears existing results and parameters when the type changes.
   * @param type - The search type to switch to
   */
  setSearchType: (type: SearchType) => void;

  /**
   * Sets the search parameters and automatically executes the search.
   * @param params - The search parameters for the current search type
   */
  setSearchParams: (params: SearchParams) => void;

  /**
   * Executes a search using the current search type and parameters.
   * Dispatches to the appropriate service and stores results.
   */
  executeSearch: () => Promise<void>;

  /**
   * Replaces the entire filters object and re-applies filtering.
   * @param filters - The new filter configuration
   */
  setFilters: (filters: SearchFilters) => void;

  /**
   * Merges a single filter value into the existing filter state.
   * @param key - The filter key to update
   * @param value - The filter value to set
   */
  updateFilter: (key: string, value: unknown) => void;

  /**
   * Resets all search state back to initial defaults.
   */
  clearSearch: () => void;
}

/** Combined type for the search store */
export type SearchStore = SearchState & SearchActions;

/** Initial state factory for the search store */
const initialSearchState: SearchState = {
  searchType: 'helis',
  searchParams: {},
  results: null,
  isLoading: false,
  error: null,
  filters: {},
  recentSearches: [],
};

/**
 * Creates the Zustand search store.
 * Manages search type selection, parameter updates, API search execution,
 * filter application, and recent search history.
 */
export const useSearchStore = create<SearchStore>()((set, get) => ({
  // ── Initial State ────────────────────────────────────────────────
  ...initialSearchState,

  // ── Actions ──────────────────────────────────────────────────────

  /**
   * Switches to a different search type and clears previous results.
   */
  setSearchType: (type: SearchType): void => {
    set({
      searchType: type,
      searchParams: {},
      results: null,
      filters: {},
      error: null,
    });
  },

  /**
   * Updates the search parameters and triggers a new search.
   */
  setSearchParams: (params: SearchParams): void => {
    set({ searchParams: params });
    get().executeSearch();
  },

  /**
   * Executes the search against the appropriate service endpoint
   * based on the current search type. Records the search in recent searches.
   */
  executeSearch: async (): Promise<void> => {
    const { searchType, searchParams } = get();
    set({ isLoading: true, error: null });

    try {
      let response;

      switch (searchType) {
        case 'helis': {
          response = await trekService.getAll(
            searchParams as TrekSearchParams,
          );
          break;
        }
        default: {
          set({ isLoading: false, error: 'Invalid search type' });
          return;
        }
      }

      const recentSearch: RecentSearch = {
        type: searchType,
        params: searchParams,
        timestamp: Date.now(),
        label: buildSearchLabel(searchType, searchParams),
      };

      set((state) => ({
        results: response.data as SearchResults,
        isLoading: false,
        recentSearches: [
          recentSearch,
          ...state.recentSearches.filter(
            (s) => JSON.stringify(s.params) !== JSON.stringify(recentSearch.params),
          ),
        ].slice(0, MAX_RECENT_SEARCHES),
      }));
    } catch (error: unknown) {
      set({
        isLoading: false,
        error: errorHandler.getErrorMessage(error),
      });
    }
  },

  /**
   * Replaces the entire filters object.
   */
  setFilters: (filters: SearchFilters): void => {
    set({ filters });
  },

  /**
   * Merges a single key-value pair into the current filters.
   */
  updateFilter: (key: string, value: unknown): void => {
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    }));
  },

  /**
   * Clears all search state back to initial defaults.
   */
  clearSearch: (): void => {
    set({ ...initialSearchState });
  },
}));

/**
 * Builds a human-readable label summarizing a search for display in recent searches.
 * @param type - The search type category
 * @param params - The search parameters used
 * @returns A short label string describing the search
 */
function buildSearchLabel(type: SearchType, params: SearchParams): string {
  switch (type) {
    case 'helis': {
      const p = params as TrekSearchParams;
      return p.destination ? `Heli tours to ${p.destination}` : 'All Trekkings';
    }
    default:
      return 'Search';
  }
}
