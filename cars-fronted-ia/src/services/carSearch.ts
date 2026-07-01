import type { Car } from '../types/car';
import type { SearchFilters, SearchResult, FilterOptions } from '../types/carFilter';

/**
 * Default filter state
 */
export const defaultFilters: SearchFilters = {
  query: '',
  brands: [],
  fuelTypes: [],
  yearMin: null,
  yearMax: null,
  sortBy: 'name',
  sortOrder: 'asc',
};

/**
 * Derive filter options (brands, fuelTypes, yearRange) from the full car list
 */
export function buildFilterOptions(cars: Car[]): FilterOptions {
  const brandsMap = new Map<string, string>();
  const fuelTypesMap = new Map<string, string>();
  let minYear = Infinity;
  let maxYear = -Infinity;

  for (const car of cars) {
    brandsMap.set(car.brand.id, car.brand.name);
    fuelTypesMap.set(car.fuelType.id, car.fuelType.name);
    if (car.year < minYear) minYear = car.year;
    if (car.year > maxYear) maxYear = car.year;
  }

  const brands = Array.from(brandsMap.entries())
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const fuelTypes = Array.from(fuelTypesMap.entries())
    .map(([id, name]) => ({ id, name }))
    .sort((a, b) => a.name.localeCompare(b.name));

  return {
    brands,
    fuelTypes,
    yearRange: {
      min: isFinite(minYear) ? minYear : 1900,
      max: isFinite(maxYear) ? maxYear : new Date().getFullYear(),
    },
  };
}

/**
 * Apply search filters to a car list and return a SearchResult
 */
export function applyFilters(cars: Car[], filters: SearchFilters): SearchResult {
  let result = [...cars];

  // Text search: model name or brand name (case-insensitive, partial match)
  if (filters.query.trim()) {
    const q = filters.query.trim().toLowerCase();
    result = result.filter(
      (car) =>
        car.model.toLowerCase().includes(q) ||
        car.brand.name.toLowerCase().includes(q)
    );
  }

  // Brand filter (OR logic)
  if (filters.brands.length > 0) {
    result = result.filter((car) => filters.brands.includes(car.brand.id));
  }

  // Fuel type filter (OR logic)
  if (filters.fuelTypes.length > 0) {
    result = result.filter((car) => filters.fuelTypes.includes(car.fuelType.id));
  }

  // Year range filter (inclusive)
  if (filters.yearMin !== null) {
    result = result.filter((car) => car.year >= filters.yearMin!);
  }
  if (filters.yearMax !== null) {
    result = result.filter((car) => car.year <= filters.yearMax!);
  }

  // Sorting
  result.sort((a, b) => {
    let cmp = 0;
    switch (filters.sortBy) {
      case 'name':
        cmp = a.model.localeCompare(b.model);
        break;
      case 'year':
        cmp = a.year - b.year;
        break;
      case 'brand':
        cmp = a.brand.name.localeCompare(b.brand.name);
        break;
    }
    return filters.sortOrder === 'desc' ? -cmp : cmp;
  });

  return {
    cars: result,
    total: result.length,
    filters,
  };
}

/**
 * Serialize filters to URL search params
 */
export function filtersToParams(filters: SearchFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.query) params.set('q', filters.query);
  filters.brands.forEach((b) => params.append('brands', b));
  filters.fuelTypes.forEach((f) => params.append('fuelTypes', f));
  if (filters.yearMin !== null) params.set('yearMin', String(filters.yearMin));
  if (filters.yearMax !== null) params.set('yearMax', String(filters.yearMax));
  if (filters.sortBy !== 'name') params.set('sortBy', filters.sortBy);
  if (filters.sortOrder !== 'asc') params.set('sortOrder', filters.sortOrder);
  return params;
}

/**
 * Parse URL search params back into filters
 */
export function paramsToFilters(params: URLSearchParams): SearchFilters {
  const yearMin = params.get('yearMin');
  const yearMax = params.get('yearMax');
  return {
    query: params.get('q') ?? '',
    brands: params.getAll('brands'),
    fuelTypes: params.getAll('fuelTypes'),
    yearMin: yearMin ? parseInt(yearMin, 10) : null,
    yearMax: yearMax ? parseInt(yearMax, 10) : null,
    sortBy: (params.get('sortBy') as SearchFilters['sortBy']) ?? 'name',
    sortOrder: (params.get('sortOrder') as SearchFilters['sortOrder']) ?? 'asc',
  };
}
