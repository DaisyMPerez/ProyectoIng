/*import { apiClient } from './api';
import type { CarsResponse } from '../types/car';

*/

import { apiClient } from './api';
import { AxiosError } from 'axios';
import type {
  BrandsResponse,
  Car,
  CarsResponse,
  CategoriesResponse,
  CreateCarPayload,
  FuelTypesResponse,
} from '../types/car';

const CARS_ENDPOINTS: string[] = ['/cars', '/vehicles'];
const BRAND_ENDPOINTS: string[] = [
  '/cars/cars-brands',
  '/cars/vehicle-brands',
  '/vehicles/vehicle-brands',
  '/brands',
];
const CATEGORY_ENDPOINTS: string[] = [
  '/cars/cars-categories',
  '/vehicles/cars-categories',
  '/cars-categories',
  '/categories',
];
const FUEL_TYPE_ENDPOINTS: string[] = [
  '/cars/cars-fuel-types',
  '/vehicles/cars-fuel-types',
  '/cars-fuel-types',
  '/fuel-types',
  '/fuelTypes',
];
const CREATE_CAR_ENDPOINTS: string[] = ['/cars', '/vehicles'];

const isNotFoundError = (error: unknown): boolean => {
  return error instanceof AxiosError && error.response?.status === 404;
};

const getFirstAvailable = async <T>(endpoints: string[]): Promise<T> => {
  let lastError: unknown = null;

  for (const endpoint of endpoints) {
    try {
      const response = await apiClient.get<T>(endpoint);
      return response.data;
    } catch (error: unknown) {
      lastError = error;

      if (!isNotFoundError(error)) {
        throw error;
      }
    }
  }

  throw lastError;
};

const postFirstAvailable = async <T>(endpoints: string[], data: FormData): Promise<T> => {
  let lastError: unknown = null;

  for (const endpoint of endpoints) {
    try {
      const response = await apiClient.post<T>(endpoint, data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error: unknown) {
      lastError = error;

      if (!isNotFoundError(error)) {
        throw error;
      }
    }
  }

  throw lastError;
};

export const carsService = {
  /**
   * Fetches all registered cars.
   * @returns Array of car objects.
   */
  async getCars(): Promise<CarsResponse> {
    try {
      return await getFirstAvailable<CarsResponse>(CARS_ENDPOINTS);
    } catch (error: unknown) {
      console.error('Failed to fetch cars:', error);
      throw error;
    }
  },

  /**
   * Fetches all available car brands.
   * @returns Array of brand catalog records.
   */
  async getBrands(): Promise<BrandsResponse> {
    try {
      return await getFirstAvailable<BrandsResponse>(BRAND_ENDPOINTS);
    } catch (error: unknown) {
      console.error('Failed to fetch car brands:', error);
      throw error;
    }
  },

  /**
   * Fetches all available car categories.
   * @returns Array of category catalog records.
   */
  async getCategories(): Promise<CategoriesResponse> {
    try {
      return await getFirstAvailable<CategoriesResponse>(CATEGORY_ENDPOINTS);
    } catch (error: unknown) {
      console.error('Failed to fetch car categories:', error);
      throw error;
    }
  },

  /**
   * Fetches all available fuel types.
   * @returns Array of fuel type catalog records.
   */
  async getFuelTypes(): Promise<FuelTypesResponse> {
    try {
      return await getFirstAvailable<FuelTypesResponse>(FUEL_TYPE_ENDPOINTS);
    } catch (error: unknown) {
      console.error('Failed to fetch car fuel types:', error);
      throw error;
    }
  },

  /**
   * Creates a new car record with optional image upload.
   * @param carData - Validated car registration data.
   * @returns Newly created car object.
   */
  async createCar(carData: CreateCarPayload): Promise<Car> {
    try {
      const formData = new FormData();
      formData.append('brand_id', carData.brand_id);
      formData.append('category_id', carData.category_id);
      formData.append('fuel_type_id', carData.fuel_type_id);
      formData.append('model', carData.model);
      formData.append('year', String(carData.year));

      if (carData.description) {
        formData.append('description', carData.description);
      }

      if (carData.image) {
        formData.append('image', carData.image);
      }

      return await postFirstAvailable<Car>(CREATE_CAR_ENDPOINTS, formData);
    } catch (error: unknown) {
      console.error('Failed to create car:', error);
      throw error;
    }
  },

  async deleteCar(id: string): Promise<{success: boolean}>{
    const response = await apiClient.delete<{success: boolean}>(`/cars/${id}`);
    return response.data;
  }
}
