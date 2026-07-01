/**
 * YearRangeFilter component
 * Min/max number inputs for filtering cars by year range
 */

interface YearRangeFilterProps {
  min: number | null;
  max: number | null;
  bounds: { min: number; max: number };
  onChange: (min: number | null, max: number | null) => void;
  error?: string;
}

const YearRangeFilter = ({ min, max, bounds, onChange, error }: YearRangeFilterProps) => {
  const handleMin = (value: string) => {
    const parsed = value === '' ? null : parseInt(value, 10);
    onChange(isNaN(parsed as number) ? null : parsed, max);
  };

  const handleMax = (value: string) => {
    const parsed = value === '' ? null : parseInt(value, 10);
    onChange(min, isNaN(parsed as number) ? null : parsed);
  };

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-gray-700 mb-2">Year Range</legend>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={min ?? ''}
          onChange={(e) => handleMin(e.target.value)}
          placeholder={String(bounds.min)}
          min={bounds.min}
          max={bounds.max}
          aria-label="Minimum year"
          className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <span className="text-gray-400 text-sm shrink-0">to</span>
        <input
          type="number"
          value={max ?? ''}
          onChange={(e) => handleMax(e.target.value)}
          placeholder={String(bounds.max)}
          min={bounds.min}
          max={bounds.max}
          aria-label="Maximum year"
          className="w-full px-3 py-1.5 border border-gray-300 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-600" role="alert">{error}</p>
      )}
    </fieldset>
  );
};

export default YearRangeFilter;
