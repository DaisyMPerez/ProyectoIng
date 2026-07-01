
import { useEffect, useState } from "react";

interface Option {
  id: string;
  name: string;
}

interface Vehicle {
  id: string;
  model: string;
  year: number;
  description?: string;
  imageUrl?: string;
  brand: { id: string; name: string };
  category: { id: string; name: string };
  fuelType: { id: string; name: string };
}

interface Props {
  vehicle: Vehicle;
  brands: Option[];
  categories: Option[];
  fuelTypes: Option[];
  token: string;
  onClose: () => void;
  onSuccess: (vehicle: Vehicle) => void;
}

export default function UpdateVehicleModal({
  vehicle,
  brands,
  categories,
  fuelTypes,
  token,
  onClose,
  onSuccess,
}: Props) {
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [description, setDescription] = useState("");
  const [brandId, setBrandId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [fuelTypeId, setFuelTypeId] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setModel(vehicle.model);
    setYear(vehicle.year.toString());
    setDescription(vehicle.description ?? "");
    setBrandId(vehicle.brand.id);
    setCategoryId(vehicle.category.id);
    setFuelTypeId(vehicle.fuelType.id);
  }, [vehicle]);

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append("brand_id", brandId);
    formData.append("category_id", categoryId);
    formData.append("fuel_type_id", fuelTypeId);
    formData.append("model", model);
    formData.append("year", year);
    formData.append("description", description);

    if (image) formData.append("image", image);

    setLoading(true);

    try {
      const response = await fetch(`http://localhost:3000/api/cars/${vehicle.id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Update failed");
      }

      const data = await response.json();
      
      // Construct the complete updated vehicle with relation details for the state
      const selectedBrand = brands.find(b => b.id === brandId);
      const selectedCategory = categories.find(c => c.id === categoryId);
      const selectedFuelType = fuelTypes.find(f => f.id === fuelTypeId);

      const updatedVehicle = {
        ...data.vehicle,
        brand: selectedBrand || vehicle.brand,
        category: selectedCategory || vehicle.category,
        fuelType: selectedFuelType || vehicle.fuelType,
      };

      onSuccess(updatedVehicle);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-full max-w-lg overflow-hidden transform transition-all animate-scale-in">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit Vehicle Details
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Model */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Model Name</label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm text-gray-900"
              placeholder="e.g. Camry"
            />
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Model Year</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm text-gray-900"
              placeholder="e.g. 2022"
            />
          </div>

          {/* Select Options Group */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Brand */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Brand</label>
              <select
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm text-gray-900 bg-white"
              >
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm text-gray-900 bg-white"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fuel Type</label>
              <select
                value={fuelTypeId}
                onChange={(e) => setFuelTypeId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm text-gray-900 bg-white"
              >
                {fuelTypes.map((f) => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition text-sm text-gray-900 resize-none"
              placeholder="Provide a brief description..."
            />
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Vehicle Image (Optional)</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-indigo-500 transition-colors">
              <div className="space-y-1 text-center">
                <svg className="mx-auto h-10 w-10 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div className="flex text-sm text-gray-600 justify-center">
                  <label className="relative cursor-pointer bg-white rounded-md font-semibold text-indigo-600 hover:text-indigo-500 focus-within:outline-hidden">
                    <span>Upload a file</span>
                    <input
                      type="file"
                      className="sr-only"
                      onChange={(e) => setImage(e.target.files?.[0] ?? null)}
                    />
                  </label>
                </div>
                {image && <p className="text-xs font-medium text-emerald-600 mt-1">Selected: {image.name}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 bg-gray-50/50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 rounded-lg transition"
          >
            {loading ? "Updating..." : "Update Vehicle"}
          </button>
        </div>
      </div>
    </div>
  );
}
