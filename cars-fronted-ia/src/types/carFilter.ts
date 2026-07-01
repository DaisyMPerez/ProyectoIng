import type { Car } from './car';

/**
 * Available sort field options for search results
 */
export type SortBy = 'name' | 'year' | 'brand';

/**
 * Sort direction options
 */
export type SortOrder = 'asc' | 'desc';

/**
 * Current filter state for search and filtering functionality
 */
export interface SearchFilters {
  query: string;
  brands: string[];
  fuelTypes: string[];
  yearMin: number | null;
  yearMax: number | null;
  sortBy: SortBy;
  sortOrder: SortOrder;
}

/**
 * Result structure returned after applying filters
 */
export interface SearchResult {
  cars: Car[];
  total: number;
  filters: SearchFilters;
}

/**
 * Options available for filter controls (populated from car data)
 */
export interface FilterOptions {
  brands: Array<{ id: string; name: string }>;
  fuelTypes: Array<{ id: string; name: string }>;
  yearRange: { min: number; max: number };
}
