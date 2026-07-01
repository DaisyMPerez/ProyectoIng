/**
 * FuelTypeFilter component
 * Checkbox group for filtering cars by fuel type
 */

interface FuelTypeFilterProps {
  selected: string[];
  options: Array<{ id: string; name: string }>;
  onChange: (fuelTypeIds: string[]) => void;
}

const FuelTypeFilter = ({ selected, options, onChange }: FuelTypeFilterProps) => {
  const handleChange = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((f) => f !== id));
    } else {
      onChange([...selected, id]);
    }
  };

  return (
    <fieldset>
      <legend className="text-sm font-semibold text-gray-700 mb-2">Fuel Type</legend>
      <div className="space-y-1.5">
        {options.map((fuelType) => (
          <label
            key={fuelType.id}
            className="flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-gray-900"
          >
            <input
              type="checkbox"
              checked={selected.includes(fuelType.id)}
              onChange={() => handleChange(fuelType.id)}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
            />
            {fuelType.name}
          </label>
        ))}
        {options.length === 0 && (
          <p className="text-xs text-gray-400">No fuel types available</p>
        )}
      </div>
    </fieldset>
  );
};

export default FuelTypeFilter;
