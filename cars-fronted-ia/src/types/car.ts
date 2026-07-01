export interface Brand {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface FuelType {
  id: string;
  name: string;
}

export interface Car {
  id: string;
  model: string;
  year: number;
  description: string;
  image: string | null;
  imageUrl: string | null;
  created_at: string;
  updated_at: string;
  brand: Brand;
  category: Category;
  fuelType: FuelType;
}

export type CarsResponse = Car[];

//
export type BrandsResponse = Brand[];

export type CategoriesResponse = Category[];

export type FuelTypesResponse = FuelType[];

export interface CreateCarPayload {
  brand_id: string;
  category_id: string;
  fuel_type_id: string;
  model: string;
  year: number;
  description?: string;
  image?: File;
}
