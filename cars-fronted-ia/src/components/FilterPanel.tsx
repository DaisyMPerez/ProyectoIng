/**
 * FilterPanel component
 * Sidebar container for all filter controls
 */
import type { SearchFilters, FilterOptions } from '../types/carFilter';
import BrandFilter from './BrandFilter';
import FuelTypeFilter from './FuelTypeFilter';
import YearRangeFilter from './YearRangeFilter';

interface FilterPanelProps {
  filters: SearchFilters;
  options: FilterOptions;
  onFilterChange: (partial: Partial<SearchFilters>) => void;
  onClearAll: () => void;
  yearError?: string;
}

const FilterPanel = ({
  filters,
  options,
  onFilterChange,
  onClearAll,
  yearError,
}: FilterPanelProps) => {
  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.fuelTypes.length > 0 ||
    filters.yearMin !== null ||
    filters.yearMax !== null;

  return (
    <aside
      aria-label="Filter options"
      className="bg-white border border-gray-200 rounded-lg p-4 space-y-5"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium transition"
          >
            Clear all
          </button>
        )}
      </div>

      <BrandFilter
        selected={filters.brands}
        options={options.brands}
        onChange={(brands) => onFilterChange({ brands })}
      />

      <hr className="border-gray-100" />

      <FuelTypeFilter
        selected={filters.fuelTypes}
        options={options.fuelTypes}
        onChange={(fuelTypes) => onFilterChange({ fuelTypes })}
      />

      <hr className="border-gray-100" />

      <YearRangeFilter
        min={filters.yearMin}
        max={filters.yearMax}
        bounds={options.yearRange}
        onChange={(yearMin, yearMax) => onFilterChange({ yearMin, yearMax })}
        error={yearError}
      />
    </aside>
  );
};

export default FilterPanel;
