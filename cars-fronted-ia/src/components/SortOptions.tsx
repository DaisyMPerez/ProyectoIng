/**
 * SortOptions component
 * Dropdown controls for sorting search results
 */
import type { SortBy, SortOrder } from '../types/carFilter';

interface SortOptionsProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  onChange: (sortBy: SortBy, sortOrder: SortOrder) => void;
}

const SORT_BY_OPTIONS: Array<{ value: SortBy; label: string }> = [
  { value: 'name', label: 'Model Name' },
  { value: 'year', label: 'Year' },
  { value: 'brand', label: 'Brand' },
];

const SortOptions = ({ sortBy, sortOrder, onChange }: SortOptionsProps) => {
  const handleSortBy = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(e.target.value as SortBy, sortOrder);
  };

  const handleSortOrder = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange(sortBy, e.target.value as SortOrder);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-by" className="text-sm text-gray-600 shrink-0">
        Sort by
      </label>
      <select
        id="sort-by"
        value={sortBy}
        onChange={handleSortBy}
        className="border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {SORT_BY_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <select
        value={sortOrder}
        onChange={handleSortOrder}
        aria-label="Sort order"
        className="border border-gray-300 rounded-md px-2 py-1.5 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="asc">A → Z</option>
        <option value="desc">Z → A</option>
      </select>
    </div>
  );
};

export default SortOptions;
