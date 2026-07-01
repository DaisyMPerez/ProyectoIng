import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { AxiosError } from 'axios';
import { ZodError } from 'zod';
import { registerCarSchema, type RegisterCarFormData } from '../schemas/car.schema';
import { carsService } from '../services/cars';
import type { Brand, Car, Category, FuelType } from '../types/car';

type RegisterCarField = keyof RegisterCarFormData;

type RegisterCarFieldErrors = Partial<Record<RegisterCarField, string>>;

interface RegisterCarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCarCreated: (car: Car) => Promise<void>;
}

const getApiErrorMessage = (error: unknown, fallbackMessage: string): string => {
  if (error instanceof AxiosError) {
    const responseData = error.response?.data as { message?: string } | undefined;
    return responseData?.message || error.message || fallbackMessage;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallbackMessage;
};

/**
 * Displays a modal form for registering a new car with catalog-backed fields.
 * @param isOpen - Whether the modal is visible.
 * @param onClose - Callback when the modal closes.
 * @param onCarCreated - Callback with the newly created car.
 */
const RegisterCarModal = ({ isOpen, onClose, onCarCreated }: RegisterCarModalProps) => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [fuelTypes, setFuelTypes] = useState<FuelType[]>([]);
  const [brandId, setBrandId] = useState<string>('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [fuelTypeId, setFuelTypeId] = useState<string>('');
  const [model, setModel] = useState<string>('');
  const [year, setYear] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [image, setImage] = useState<File | undefined>(undefined);
  const [fieldErrors, setFieldErrors] = useState<RegisterCarFieldErrors>({});
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isCatalogLoading, setIsCatalogLoading] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const fetchCatalogs = async (): Promise<void> => {
      setIsCatalogLoading(true);
      setError(null);

      try {
        const [brandsData, categoriesData, fuelTypesData] = await Promise.all([
          carsService.getBrands(),
          carsService.getCategories(),
          carsService.getFuelTypes(),
        ]);

        setBrands(brandsData);
        setCategories(categoriesData);
        setFuelTypes(fuelTypesData);
      } catch (fetchError: unknown) {
        setError(getApiErrorMessage(fetchError, 'Failed to load car catalog data'));
      } finally {
        setIsCatalogLoading(false);
      }
    };

    fetchCatalogs();
  }, [isOpen]);

  const resetForm = (): void => {
    setBrandId('');
    setCategoryId('');
    setFuelTypeId('');
    setModel('');
    setYear('');
    setDescription('');
    setImage(undefined);
    setFieldErrors({});
    setError(null);
    setSuccessMessage(null);
  };

  const clearFormFields = (): void => {
    setBrandId('');
    setCategoryId('');
    setFuelTypeId('');
    setModel('');
    setYear('');
    setDescription('');
    setImage(undefined);
    setFieldErrors({});
    setError(null);
  };

  const handleClose = (): void => {
    if (isSubmitting) {
      return;
    }

    resetForm();
    onClose();
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>): void => {
    const selectedFile = event.target.files?.[0];
    setImage(selectedFile);
  };

  const setValidationErrors = (validationError: ZodError<unknown>): void => {
    const nextFieldErrors: RegisterCarFieldErrors = {};

    validationError.issues.forEach((issue) => {
      const fieldName = issue.path[0] as RegisterCarField | undefined;

      if (fieldName && !nextFieldErrors[fieldName]) {
        nextFieldErrors[fieldName] = issue.message;
      }
    });

    setFieldErrors(nextFieldErrors);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setFieldErrors({});

    try {
      const validatedData = registerCarSchema.parse({
        brand_id: brandId,
        category_id: categoryId,
        fuel_type_id: fuelTypeId,
        model,
        year,
        description: description.trim() || undefined,
        image,
      });

      setIsSubmitting(true);
      const createdCar = await carsService.createCar(validatedData);
      await onCarCreated(createdCar);
      clearFormFields();
      setSuccessMessage('Car registered successfully.');
    } catch (submitError: unknown) {
      if (submitError instanceof ZodError) {
        setValidationErrors(submitError);
        return;
      }

      setError(getApiErrorMessage(submitError, 'Failed to register car'));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 px-4 py-6">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl">
        <div className="flex items-start justify-between border-b border-gray-200 px-6 py-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Register Car</h2>
            <p className="mt-1 text-sm text-gray-600">Add a vehicle to the inventory.</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            disabled={isSubmitting}
            className="rounded-lg px-3 py-2 text-sm font-medium text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Close register car modal"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-5">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              {successMessage}
            </div>
          )}

          {isCatalogLoading ? (
            <div className="flex items-center justify-center py-10">
              <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-indigo-600"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="brand_id" className="block text-sm font-medium text-gray-700">
                    Brand <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="brand_id"
                    value={brandId}
                    onChange={(event: ChangeEvent<HTMLSelectElement>): void =>
                      setBrandId(event.target.value)
                    }
                    className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  >
                    <option value="">Select brand</option>
                    {brands.map((brand: Brand) => (
                      <option key={brand.id} value={brand.id}>
                        {brand.name}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.brand_id && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.brand_id}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="category_id" className="block text-sm font-medium text-gray-700">
                    Category <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="category_id"
                    value={categoryId}
                    onChange={(event: ChangeEvent<HTMLSelectElement>): void =>
                      setCategoryId(event.target.value)
                    }
                    className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  >
                    <option value="">Select category</option>
                    {categories.map((category: Category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.category_id && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.category_id}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="fuel_type_id" className="block text-sm font-medium text-gray-700">
                    Fuel Type <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="fuel_type_id"
                    value={fuelTypeId}
                    onChange={(event: ChangeEvent<HTMLSelectElement>): void =>
                      setFuelTypeId(event.target.value)
                    }
                    className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  >
                    <option value="">Select fuel type</option>
                    {fuelTypes.map((fuelType: FuelType) => (
                      <option key={fuelType.id} value={fuelType.id}>
                        {fuelType.name}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.fuel_type_id && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.fuel_type_id}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="model" className="block text-sm font-medium text-gray-700">
                    Model <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="model"
                    type="text"
                    value={model}
                    onChange={(event: ChangeEvent<HTMLInputElement>): void =>
                      setModel(event.target.value)
                    }
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                  {fieldErrors.model && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.model}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="year" className="block text-sm font-medium text-gray-700">
                    Year <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="year"
                    type="number"
                    value={year}
                    onChange={(event: ChangeEvent<HTMLInputElement>): void =>
                      setYear(event.target.value)
                    }
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                  {fieldErrors.year && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.year}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="image" className="block text-sm font-medium text-gray-700">
                    Image
                  </label>
                  <input
                    id="image"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-900 shadow-sm file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-indigo-700 hover:file:bg-indigo-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                  />
                  {fieldErrors.image && (
                    <p className="mt-1 text-sm text-red-600">{fieldErrors.image}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(event: ChangeEvent<HTMLTextAreaElement>): void =>
                    setDescription(event.target.value)
                  }
                  rows={4}
                  className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                />
                {fieldErrors.description && (
                  <p className="mt-1 text-sm text-red-600">{fieldErrors.description}</p>
                )}
              </div>
            </>
          )}

          <div className="flex justify-end gap-3 border-t border-gray-200 pt-5">
            <button
              type="button"
              onClick={handleClose}
              disabled={isSubmitting}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCatalogLoading || isSubmitting}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {isSubmitting ? 'Saving...' : 'Register Car'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RegisterCarModal;
