import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { carsService } from '../services/cars';
import {
  defaultFilters,
  buildFilterOptions,
  applyFilters,
  filtersToParams,
  paramsToFilters,
} from '../services/carSearch';
import { searchFiltersSchema } from '../schemas/carFilter.schema';
import type { Car } from '../types/car';
import type { SearchFilters, FilterOptions } from '../types/carFilter';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import SortOptions from '../components/SortOptions';
import SearchResults from '../components/SearchResults';

/**
 * CarSearchPage
 * Main search & filter page for the car inventory.
 * Filters are applied client-side in real-time and synced to URL params.
 */
const CarSearchPage = () => {
  const navigate = useNavigate();

  // All cars loaded once from the API
  const [allCars, setAllCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter options derived from the full car list
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    brands: [],
    fuelTypes: [],
    yearRange: { min: 1900, max: new Date().getFullYear() },
  });

  // Current filter state — initialize from URL params on mount
  const [filters, setFilters] = useState<SearchFilters>(() => {
    const params = new URLSearchParams(window.location.search);
    return paramsToFilters(params);
  });

  // Year validation error
  const [yearError, setYearError] = useState<string | undefined>(undefined);

  // Computed filtered results (real-time, no extra requests needed)
  const result = applyFilters(allCars, filters);

  // Fetch all cars once
  const fetchCars = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await carsService.getCars();
      setAllCars(data);
      setFilterOptions(buildFilterOptions(data));
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } }; message?: string })
          .response?.data?.message ??
        (err as { message?: string }).message ??
        'Failed to load cars';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  // Sync filters to URL whenever they change
  useEffect(() => {
    const params = filtersToParams(filters);
    const search = params.toString();
    const newUrl = search
      ? `${window.location.pathname}?${search}`
      : window.location.pathname;
    window.history.replaceState(null, '', newUrl);
  }, [filters]);

  const handleFilterChange = (partial: Partial<SearchFilters>) => {
    const updated = { ...filters, ...partial };

    // Validate year range with Zod
    const validation = searchFiltersSchema.safeParse(updated);
    if (!validation.success) {
      const yearIssue = validation.error.issues.find((i) => i.path.includes('yearMin'));
      setYearError(yearIssue?.message);
    } else {
      setYearError(undefined);
    }

    setFilters(updated);
  };

  const handleClearAll = () => {
    setFilters(defaultFilters);
    setYearError(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Search Cars</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Search and filter the car inventory
            </p>
          </div>
          <button
            onClick={() => navigate({ to: '/dashboard' })}
            className="text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1 transition"
          >
            <span>←</span> Back to Dashboard
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search bar — full width at top */}
        <div className="mb-6">
          <SearchBar
            value={filters.query}
            onChange={(query) => handleFilterChange({ query })}
            onClear={() => handleFilterChange({ query: '' })}
          />
        </div>

        <div className="flex gap-6">
          {/* Sidebar filters */}
          <div className="w-56 shrink-0 hidden sm:block">
            <FilterPanel
              filters={filters}
              options={filterOptions}
              onFilterChange={handleFilterChange}
              onClearAll={handleClearAll}
              yearError={yearError}
            />
          </div>

          {/* Results area */}
          <div className="flex-1 min-w-0">
            {/* Sort controls and count */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <SortOptions
                sortBy={filters.sortBy}
                sortOrder={filters.sortOrder}
                onChange={(sortBy, sortOrder) =>
                  handleFilterChange({ sortBy, sortOrder })
                }
              />
            </div>

            {/* Mobile filter controls (visible below sm) */}
            <div className="block sm:hidden mb-4">
              <FilterPanel
                filters={filters}
                options={filterOptions}
                onFilterChange={handleFilterChange}
                onClearAll={handleClearAll}
                yearError={yearError}
              />
            </div>

            <SearchResults
              results={result.cars}
              total={result.total}
              isLoading={isLoading}
              error={error}
              onRetry={fetchCars}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarSearchPage;
