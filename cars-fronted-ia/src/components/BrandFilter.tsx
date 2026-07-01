/**
 * BrandFilter component
 * Dropdown select for filtering cars by brand
 */

interface BrandFilterProps {
  selected: string[];
  options: Array<{ id: string; name: string }>;
  onChange: (brandIds: string[]) => void;
}

const BrandFilter = ({ selected, options, onChange }: BrandFilterProps) => {
  const handleChange = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((b) => b !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-gray-700 mb-2">Brand</legend>
      <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
        {options.map((brand) => (
          <label
            key={brand.id}
            className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-gray-900"
          >
            <input
              type="checkbox"
              checked={selected.includes(brand.id)}
              onChange={() => handleChange(brand.id)}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            {brand.name}
          </label>
        ))}
        {options.length === 0 && (
          <p className="text-xs text-gray-400">No brands available</p>
        )}
      </div>
    </fieldset>
  );
};

export default BrandFilter;
