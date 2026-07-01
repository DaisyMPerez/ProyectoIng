
export interface Vehicle {
  id: string;
  model: string;
  year: number;
  description?: string;
  imageUrl?: string;

  brand: {
    id: string;
    name: string;
  };

  category: {
    id: string;
    name: string;
  };

  fuelType: {
    id: string;
    name: string;
  };
}
