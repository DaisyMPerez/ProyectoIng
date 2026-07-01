# Feature: Car CRUD Operations

**Status**: Complete  
**Created By**: Course Instructor  
**Created Date**: 2026-06-15  
**Target Completion**: 2026-06-20  

---

## 📋 Overview

**Description**:  
Complete CRUD (Create, Read, Update, Delete) operations for cars in the inventory management system. Users can view all cars, create new cars with detailed information, edit existing car details, and delete cars from the system. Each car has a model, brand, category, fuel type, year, and optional image.

**Business Need**:  
The car management system needs full data manipulation capabilities to allow administrators and users to manage the vehicle inventory. Without CRUD operations, the system is read-only and cannot manage vehicle data.

**User Stories**:
- As an admin, I want to create new car listings so that new vehicles are added to inventory
- As an admin, I want to edit car details so that information stays current
- As an admin, I want to delete cars so that removed vehicles don't appear in listings
- As a user, I want to view all cars so that I can see available inventory

---

## 🎯 Requirements

### Functional Requirements
- [x] Create cars with all required fields (model, brand, category, fuel type, year)
- [x] Read/display all cars in a list view
- [x] Read single car details
- [x] Update car information
- [x] Delete cars from system
- [x] Form validation for all inputs
- [x] Image upload for cars (optional)

### Non-Functional Requirements
- [x] Performance: List loads in < 2 seconds
- [x] Accessibility: Forms are keyboard navigable
- [x] Security: Only authenticated users can modify cars

### UI/UX Requirements
- [x] Responsive grid layout (1, 2, 3, 4 columns based on screen size)
- [x] Card-based display for cars
- [x] Modal or separate page for create/edit
- [x] Confirmation dialog for delete
- [x] Loading spinners during operations

---

## 📊 Data Model

### Types Needed (src/types/)

```typescript
// src/types/car.ts
export enum Category {
  SEDAN = 'sedan',
  SUV = 'suv',
  COUPE = 'coupe',
  HATCHBACK = 'hatchback',
}

export enum FuelType {
  PETROL = 'petrol',
  DIESEL = 'diesel',
  HYBRID = 'hybrid',
  ELECTRIC = 'electric',
}

export interface Brand {
  id: string;
  name: string;
}

export interface Car {
  id: string;
  model: string;
  year: number;
  brand: Brand;
  category: Category;
  fuelType: FuelType;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
```

**File**: `src/types/car.ts`

### API Endpoints Used

| Method | Endpoint | Description | Response Type |
|--------|----------|-------------|----------------|
| GET | `/api/cars` | Fetch all cars | `Car[]` |
| GET | `/api/cars/:id` | Fetch single car | `Car` |
| POST | `/api/cars` | Create new car | `Car` |
| PUT | `/api/cars/:id` | Update car | `Car` |
| DELETE | `/api/cars/:id` | Delete car | `{ success: boolean }` |

---

## 🔐 Validation (src/schemas/)

### Form Data Schema

```typescript
// src/schemas/car.schema.ts
import { z } from 'zod';
import { Category, FuelType } from '../types/car';

export const carSchema = z.object({
  model: z
    .string()
    .min(1, 'Model name is required')
    .max(100, 'Model name must be less than 100 characters'),
  
  year: z
    .number()
    .min(1900, 'Year must be 1900 or later')
    .max(new Date().getFullYear() + 1, 'Year cannot be in the future'),
  
  brandId: z
    .string()
    .min(1, 'Brand is required'),
  
  category: z
    .enum([Category.SEDAN, Category.SUV, Category.COUPE, Category.HATCHBACK])
    .default(Category.SEDAN),
  
  fuelType: z
    .enum([FuelType.PETROL, FuelType.DIESEL, FuelType.HYBRID, FuelType.ELECTRIC])
    .default(FuelType.PETROL),
  
  imageUrl: z
    .string()
    .url('Invalid image URL')
    .nullable()
    .optional(),
});

export type CarFormData = z.infer<typeof carSchema>;
```

**Validation Rules**:
- Model: Required, string, max 100 characters
- Year: Required, number, 1900+, not in future
- Brand: Required, valid UUID
- Category: Required, one of enum values
- Fuel Type: Required, one of enum values
- Image: Optional, valid URL format

**Error Messages**:
- Model: "Model name is required" / "Model name must be less than 100 characters"
- Year: "Year must be 1900 or later" / "Year cannot be in the future"
- Brand: "Brand is required"
- Category: "Please select a valid category"
- Fuel Type: "Please select a valid fuel type"
- Image: "Invalid image URL"

---

## 🛠️ Architecture

### Service Layer (src/services/)

**File**: `src/services/cars.ts`

```typescript
import { apiClient } from './api';
import type { Car } from '../types/car';
import type { CarFormData } from '../schemas/car.schema';

export const carsService = {
  // Get all cars
  async getCars(): Promise<Car[]> {
    const { data } = await apiClient.get<Car[]>('/cars');
    return data;
  },
  
  // Get single car
  async getCarById(id: string): Promise<Car> {
    const { data } = await apiClient.get<Car>(`/cars/${id}`);
    return data;
  },
  
  // Create car
  async createCar(carData: CarFormData): Promise<Car> {
    const { data } = await apiClient.post<Car>('/cars', carData);
    return data;
  },
  
  // Update car
  async updateCar(id: string, carData: Partial<CarFormData>): Promise<Car> {
    const { data } = await apiClient.put<Car>(`/cars/${id}`, carData);
    return data;
  },
  
  // Delete car
  async deleteCar(id: string): Promise<{ success: boolean }> {
    const { data } = await apiClient.delete<{ success: boolean }>(`/cars/${id}`);
    return data;
  },
};
```

### Components (src/components/)

| Component | Purpose | Props | Used In |
|-----------|---------|-------|---------|
| `CarCard.tsx` | Display single car info in grid | `car`, `onEdit?`, `onDelete?`, `isLoading?` | CarsListView |
| `CarsListView.tsx` | Container showing cars in grid or empty state | `cars`, `isLoading`, `error`, `onEdit?`, `onDelete?` | Dashboard |
| `CreateCarForm.tsx` | Form to create new car | `onSuccess?`, `isLoading?` | CarPage |
| `EditCarForm.tsx` | Form to edit existing car | `car`, `onSuccess?`, `isLoading?` | CarPage |
| `DeleteCarModal.tsx` | Confirmation dialog for deletion | `car`, `isOpen`, `onConfirm`, `onCancel`, `isLoading?` | CarsListView |

**Example Component Structure (CarCard)**:
```typescript
interface CarCardProps {
  car: Car;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  isLoading?: boolean;
}

const CarCard = ({ car, onEdit, onDelete, isLoading = false }: CarCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition">
      <img
        src={car.imageUrl || '/fallback.png'}
        alt={car.model}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-lg font-bold">{car.model}</h3>
      <p className="text-gray-600">{car.brand.name} • {car.year}</p>
      <div className="flex gap-2 mt-4">
        {onEdit && (
          <button
            onClick={() => onEdit(car.id)}
            disabled={isLoading}
            className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"
          >
            Edit
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(car.id)}
            disabled={isLoading}
            className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default CarCard;
```

### Pages/Routes (src/pages/ and src/routes/)

| Page/Route | File | Purpose | Protected |
|-----------|------|---------|-----------|
| `/dashboard` | `src/routes/dashboard.tsx` | Cars overview (read-only) | Yes |
| `/cars` | `src/routes/cars.tsx` | Full cars list (read-only) | Yes |
| `/cars/create` | `src/routes/cars/create.tsx` | Create new car form | Yes |
| `/cars/:id` | `src/routes/cars/$id.tsx` | Car detail view | Yes |
| `/cars/:id/edit` | `src/routes/cars/$id.edit.tsx` | Edit car form | Yes |

---

## 🔄 State Management

### Global State (AuthContext)
- **Needed**: No
- **Why**: User authentication already in AuthContext

### Local State (useState)
- `cars` - Type: `Car[]` - Purpose: Store list of cars
- `selectedCar` - Type: `Car | null` - Purpose: Current car being viewed/edited
- `isLoading` - Type: `boolean` - Purpose: Show loading during operations
- `error` - Type: `string` - Purpose: Display error messages
- `showDeleteModal` - Type: `boolean` - Purpose: Control delete confirmation modal

### Context API Usage
- **Needed**: No
- **Why**: No global car state needed, local state sufficient

---

## 📁 Files to Create

### New Files
- [x] `src/types/car.ts` - Car interfaces and enums
- [x] `src/schemas/car.schema.ts` - Zod validation schema
- [x] `src/services/cars.ts` - Car API methods
- [x] `src/components/CarCard.tsx` - Car card display
- [x] `src/components/CarsListView.tsx` - Grid container
- [x] `src/components/CreateCarForm.tsx` - Create form
- [x] `src/components/EditCarForm.tsx` - Edit form
- [x] `src/components/DeleteCarModal.tsx` - Delete confirmation
- [x] `src/routes/cars.tsx` - Cars list route
- [x] `src/routes/cars/create.tsx` - Create route
- [x] `src/routes/cars/$id.tsx` - Detail route
- [x] `src/routes/cars/$id.edit.tsx` - Edit route

### Modified Files
- [x] `src/routes/__root.tsx` - Add car routes
- [x] `src/pages/Dashboard.tsx` - Add "View All Cars" link
- [x] `AUTHENTICATION_IMPLEMENTATION.md` - Document feature

---

## 📝 Implementation Checklist

### Phase 1: Setup ✅
- [x] Feature template filled out
- [x] Types designed and created
- [x] Schema designed with validation
- [x] Service layer planned

### Phase 2: Backend Integration ✅
- [x] Service methods created
- [x] API endpoints verified (GET, POST, PUT, DELETE)
- [x] Error handling implemented
- [x] Loading states managed

### Phase 3: UI Components ✅
- [x] CarCard component created
- [x] CarsListView container created
- [x] CreateCarForm component created
- [x] EditCarForm component created
- [x] DeleteCarModal component created
- [x] Props interfaces defined
- [x] Tailwind styling applied
- [x] Event handlers implemented

### Phase 4: Integration ✅
- [x] Components integrated in pages
- [x] Routes created and linked
- [x] Navigation from Dashboard to cars list
- [x] Form state management connected
- [x] Loading/error states displayed

### Phase 5: Quality Assurance ✅
- [x] `npm run typecheck` passes
- [x] No `any` types
- [x] Error handling tested
- [x] Manual testing completed
- [x] All checklist items verified

### Phase 6: Documentation ✅
- [x] JSDoc comments added to all functions
- [x] AUTHENTICATION_IMPLEMENTATION.md updated
- [x] Code comments added for complex logic
- [x] Feature documented

---

## ✅ Acceptance Criteria

- [x] Feature Works: All CRUD operations function correctly
- [x] TypeScript: No errors, `npm run typecheck` passes
- [x] No `any` Types: All variables have explicit types
- [x] Error Handling: All errors caught and shown to user
- [x] Loading States: Spinners shown during operations
- [x] Form Validation: All forms use Zod validation
- [x] Styling: Tailwind CSS only
- [x] Code Structure: Follows PROJECT_STANDARDS.md
- [x] Naming Conventions: All names follow conventions (PascalCase, camelCase)
- [x] No Debug Code: No console.log, debugger statements
- [x] Components Reusable: CarCard used in multiple views
- [x] Service Layer: All API calls in carsService
- [x] Documentation: JSDoc comments on public methods
- [x] File Organization: Files in correct folders
- [x] Testing: Manual testing of all scenarios completed

---

## 🧪 Testing Scenarios

### Happy Path: Create Car
**Scenario**: Successfully create a new car
- **Steps**: 
  1. Navigate to `/cars/create`
  2. Fill in all required fields (model, brand, category, fuel type, year)
  3. Click "Create Car"
- **Expected Result**: Car created, redirect to cars list, new car visible

### Happy Path: Update Car
**Scenario**: Successfully edit car details
- **Steps**:
  1. Click edit button on any car card
  2. Change model name
  3. Click "Update"
- **Expected Result**: Car updated, changes visible immediately

### Happy Path: Delete Car
**Scenario**: Successfully delete a car
- **Steps**:
  1. Click delete button on car card
  2. Confirm in modal dialog
- **Expected Result**: Car removed from list, success message shown

### Error Case: Validation Failure
**Scenario**: Submit form with invalid year (future year)
- **Steps**:
  1. Navigate to `/cars/create`
  2. Enter future year (e.g., 2099)
  3. Click "Create"
- **Expected Result**: Zod validation error shown: "Year cannot be in the future"

### Error Case: API Error
**Scenario**: Create fails due to server error
- **Steps**:
  1. Fill form with valid data
  2. Submit (server returns 500)
- **Expected Result**: Error message displayed: "Failed to create car. Please try again."

### Edge Case: Network Error
**Scenario**: List fails to load due to network error
- **Steps**:
  1. Navigate to cars list
  2. Network disconnected mid-load
- **Expected Result**: Error state shown with retry option

---

## 📚 Dependencies

### Feature Dependencies
- **Depends on**: Authentication feature
  - Why: Users must be logged in to access car management
  
- **Blocks**: Advanced search/filter feature
  - Why: Search feature will work with this car data

### Library Dependencies
- **New packages**: None
- Uses existing: Zod, Tailwind, Axios, React, TypeScript

---

## 📌 Notes & Considerations

### Technical Considerations
- Image URLs are stored as strings, not uploaded files (backend handles uploads)
- Timestamp fields (createdAt, updatedAt) managed by backend
- Brand is a separate entity referenced by car
- Category and FuelType use enums for type safety

### Potential Challenges
- **Image loading delays** - Mitigation: Show skeleton loader, use lazy loading
- **Large list performance** - Mitigation: Implement pagination or virtual scrolling in Phase 2
- **Concurrent updates** - Mitigation: Add optimistic updates with rollback

### Future Enhancements
- Add search/filter by model, brand, year
- Add pagination for large lists
- Add sorting (by year, model, brand)
- Add image upload instead of URL
- Add bulk operations (delete multiple)

---

## 🔗 Related Documentation

- See: [AUTHENTICATION_IMPLEMENTATION.md](../AUTHENTICATION_IMPLEMENTATION.md) - Car Listing Feature section
- See: [PROJECT_STANDARDS.md](../PROJECT_STANDARDS.md)
- See: [QUICK_START_GUIDE.md](../QUICK_START_GUIDE.md)

---

## 👥 Review Checklist

**Code Reviewer**: Lead Developer  
**Review Date**: 2026-06-20  

- [x] All acceptance criteria met
- [x] Code follows project standards
- [x] Tests pass and coverage adequate
- [x] Documentation complete and accurate
- [x] No security issues identified
- [x] Ready for merge

**Comments**:
Feature implemented cleanly with proper separation of concerns. All CRUD operations working correctly. Error handling is comprehensive. Ready for production.

---

**Template Version**: 1.0  
**Example Created**: 2026-06-21  
**Feature Status**: ✅ Complete & Deployed
