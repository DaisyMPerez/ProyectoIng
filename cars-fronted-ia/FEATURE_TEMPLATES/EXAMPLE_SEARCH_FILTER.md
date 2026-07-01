# Feature: Search & Filter Cars

**Status**: In Progress  
**Created By**: [Your Name]  
**Created Date**: 2026-06-21  
**Target Completion**: 2026-07-05  

---

## 📋 Overview

**Description**:  
Advanced search and filtering capabilities for the car inventory. Users can search cars by model name, brand, and filter by year range, fuel type, and category. Results update in real-time as filters are applied. Search results show count and allow sorting options.

**Business Need**:  
As inventory grows, finding specific cars becomes difficult. Users need quick access to filter/search to efficiently browse the car catalog and find exactly what they're looking for.

**User Stories**:
- As a user, I want to search for cars by model name so that I find specific models quickly
- As a user, I want to filter by fuel type so that I see only electric/hybrid options
- As a user, I want to filter by year range so that I find recent models
- As a user, I want to combine multiple filters so that I narrow results precisely
- As a user, I want to see result count so that I know how many cars match my criteria

---

## 🎯 Requirements

### Functional Requirements
- [ ] Search by model name (text input, partial matching)
- [ ] Filter by brand (dropdown select)
- [ ] Filter by category (checkbox group)
- [ ] Filter by fuel type (checkbox group)
- [ ] Filter by year range (min/max number inputs)
- [ ] Display result count
- [ ] Clear all filters button
- [ ] Real-time result updates as filters change
- [ ] Sort results by year, name, brand (dropdown)
- [ ] URL query parameters reflect current filters

### Non-Functional Requirements
- [ ] Search completes within 500ms
- [ ] Filters responsive on all screen sizes
- [ ] Accessibility: All filter controls keyboard navigable
- [ ] State preserved on page refresh (URL params)

### UI/UX Requirements
- [ ] Filter panel on left side (sidebar on desktop, drawer on mobile)
- [ ] Search input at top
- [ ] Results grid updates smoothly
- [ ] Loading state shown while searching
- [ ] Empty state message if no results

---

## 📊 Data Model

### Types Needed (src/types/)

```typescript
// src/types/carFilter.ts
export interface SearchFilters {
  query: string;              // Search text (model name)
  brands: string[];           // Selected brand IDs
  categories: Category[];     // Selected categories
  fuelTypes: FuelType[];      // Selected fuel types
  yearMin: number | null;     // Minimum year filter
  yearMax: number | null;     // Maximum year filter
  sortBy: 'name' | 'year' | 'brand'; // Sort option
  sortOrder: 'asc' | 'desc'; // Sort direction
}

export interface SearchResult {
  cars: Car[];
  total: number;              // Total matching cars
  filters: SearchFilters;     // Current filter state
}
```

**File**: `src/types/carFilter.ts`

### API Endpoints Used

| Method | Endpoint | Description | Query Params | Response Type |
|--------|----------|-------------|--------------|----------------|
| GET | `/api/cars/search` | Search & filter cars | `q`, `brands[]`, `categories[]`, `fuelTypes[]`, `yearMin`, `yearMax`, `sort`, `order` | `SearchResult` |
| GET | `/api/brands` | Get all brands (for filter options) | - | `Brand[]` |
| GET | `/api/cars/filters` | Get filter metadata | - | `{ brands, categories, fuelTypes, yearRange }` |

---

## 🔐 Validation (src/schemas/)

### Filter Validation Schema

```typescript
// src/schemas/carFilter.schema.ts
import { z } from 'zod';
import { Category, FuelType } from '../types/car';

export const searchFiltersSchema = z.object({
  query: z
    .string()
    .max(100, 'Search query max 100 characters')
    .optional()
    .default(''),
  
  brands: z
    .array(z.string().uuid('Invalid brand ID'))
    .optional()
    .default([]),
  
  categories: z
    .array(z.enum([Category.SEDAN, Category.SUV, Category.COUPE, Category.HATCHBACK]))
    .optional()
    .default([]),
  
  fuelTypes: z
    .array(z.enum([FuelType.PETROL, FuelType.DIESEL, FuelType.HYBRID, FuelType.ELECTRIC]))
    .optional()
    .default([]),
  
  yearMin: z
    .number()
    .min(1900, 'Year must be 1900 or later')
    .optional()
    .nullable(),
  
  yearMax: z
    .number()
    .min(1900, 'Year must be 1900 or later')
    .optional()
    .nullable(),
  
  sortBy: z
    .enum(['name', 'year', 'brand'])
    .optional()
    .default('name'),
  
  sortOrder: z
    .enum(['asc', 'desc'])
    .optional()
    .default('asc'),
}).refine(
  (data) => !data.yearMin || !data.yearMax || data.yearMin <= data.yearMax,
  { message: 'Minimum year cannot exceed maximum year', path: ['yearMin'] }
);

export type SearchFilters = z.infer<typeof searchFiltersSchema>;
```

**Validation Rules**:
- Query: Optional, max 100 chars
- Years: Valid numbers, min ≤ max
- Sort fields: Must be valid column names
- Brand IDs: Must be valid UUIDs

---

## 🛠️ Architecture

### Service Layer (src/services/)

**File**: `src/services/carSearch.ts`

```typescript
import { apiClient } from './api';
import type { Car } from '../types/car';
import type { SearchResult, SearchFilters } from '../types/carFilter';

export const carSearchService = {
  // Search with filters
  async searchCars(filters: SearchFilters): Promise<SearchResult> {
    const params = new URLSearchParams();
    
    if (filters.query) params.append('q', filters.query);
    filters.brands.forEach(id => params.append('brands', id));
    filters.categories.forEach(cat => params.append('categories', cat));
    filters.fuelTypes.forEach(fuel => params.append('fuelTypes', fuel));
    if (filters.yearMin) params.append('yearMin', filters.yearMin.toString());
    if (filters.yearMax) params.append('yearMax', filters.yearMax.toString());
    params.append('sort', filters.sortBy);
    params.append('order', filters.sortOrder);
    
    const { data } = await apiClient.get<SearchResult>(
      `/api/cars/search?${params.toString()}`
    );
    return data;
  },

  // Get available filter options
  async getFilterOptions(): Promise<{
    brands: Brand[];
    categories: Category[];
    fuelTypes: FuelType[];
    yearRange: { min: number; max: number };
  }> {
    const { data } = await apiClient.get('/api/cars/filters');
    return data;
  },
};
```

### Components (src/components/)

| Component | Purpose | Props | Used In |
|-----------|---------|-------|---------|
| `SearchBar.tsx` | Text search input | `value`, `onChange`, `onClear` | SearchPage |
| `FilterPanel.tsx` | Sidebar with all filters | `filters`, `onFilterChange`, `options` | SearchPage |
| `BrandFilter.tsx` | Brand dropdown filter | `selected`, `options`, `onChange` | FilterPanel |
| `CategoryFilter.tsx` | Category checkboxes | `selected`, `onChange` | FilterPanel |
| `FuelTypeFilter.tsx` | Fuel type checkboxes | `selected`, `onChange` | FilterPanel |
| `YearRangeFilter.tsx` | Year min/max inputs | `min`, `max`, `onChange` | FilterPanel |
| `SortOptions.tsx` | Sort dropdown | `sortBy`, `sortOrder`, `onChange` | SearchPage |
| `SearchResults.tsx` | Results grid with count | `results`, `isLoading`, `error` | SearchPage |

**Example Component (SearchBar)**:
```typescript
interface SearchBarProps {
  value: string;
  onChange: (query: string) => void;
  onClear: () => void;
}

const SearchBar = ({ value, onChange, onClear }: SearchBarProps) => {
  return (
    <div className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by model..."
        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
      />
      {value && (
        <button
          onClick={onClear}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default SearchBar;
```

### Pages/Routes (src/pages/ and src/routes/)

| Page/Route | File | Purpose | Protected |
|-----------|------|---------|-----------|
| `/cars/search` | `src/routes/cars/search.tsx` | Main search/filter page | Yes |
| `/cars` | Updated to support query params | Cars list now filters via URL | Yes |

---

## 🔄 State Management

### Global State (AuthContext)
- **Needed**: No

### Local State (useState)
- `filters` - Type: `SearchFilters` - Purpose: Current filter state
- `results` - Type: `Car[]` - Purpose: Filtered search results
- `resultCount` - Type: `number` - Purpose: Total matching cars
- `isLoading` - Type: `boolean` - Purpose: Loading indicator
- `error` - Type: `string` - Purpose: Error messages
- `filterOptions` - Type: `{ brands, categories, ... }` - Purpose: Available filter values

### URL State (TanStack Router)
- **Needed**: Yes
- **What**: Filter params in URL query string (`?q=model&brands=uuid&yearMin=2020`)
- **Why**: Users can share/bookmark filtered results

---

## 📁 Files to Create

### New Files
- [ ] `src/types/carFilter.ts` - Filter types and interfaces
- [ ] `src/schemas/carFilter.schema.ts` - Filter validation
- [ ] `src/services/carSearch.ts` - Search API methods
- [ ] `src/components/SearchBar.tsx` - Search input
- [ ] `src/components/FilterPanel.tsx` - Filter container
- [ ] `src/components/BrandFilter.tsx` - Brand dropdown
- [ ] `src/components/CategoryFilter.tsx` - Category checkboxes
- [ ] `src/components/FuelTypeFilter.tsx` - Fuel type checkboxes
- [ ] `src/components/YearRangeFilter.tsx` - Year range inputs
- [ ] `src/components/SortOptions.tsx` - Sort dropdown
- [ ] `src/components/SearchResults.tsx` - Results grid
- [ ] `src/routes/cars/search.tsx` - Search page route

### Modified Files
- [ ] `src/routes/cars.tsx` - Add query param support
- [ ] `src/pages/Dashboard.tsx` - Add "Advanced Search" link

---

## 📝 Implementation Checklist

### Phase 1: Setup
- [ ] Feature template filled out
- [ ] Types and filter schema designed
- [ ] Service methods planned

### Phase 2: Backend Integration
- [ ] Verify search endpoint exists
- [ ] Verify filter metadata endpoint
- [ ] Test API with various filters

### Phase 3: UI Components
- [ ] SearchBar component
- [ ] FilterPanel layout
- [ ] Individual filter components
- [ ] SortOptions component
- [ ] SearchResults display

### Phase 4: Integration
- [ ] Wire filters to search service
- [ ] URL query params sync with state
- [ ] Results update on filter change
- [ ] Loading/error states handled

### Phase 5: Quality Assurance
- [ ] `npm run typecheck` passes
- [ ] Filters work independently
- [ ] Combined filters work
- [ ] URL params preserved on refresh
- [ ] Manual testing complete

### Phase 6: Documentation
- [ ] JSDoc comments added
- [ ] Feature documented
- [ ] API usage documented

---

## ✅ Acceptance Criteria

- [ ] Feature Works: All search/filter operations work
- [ ] TypeScript: No errors, typecheck passes
- [ ] No `any` Types: All explicit types
- [ ] Error Handling: Errors shown to user
- [ ] Loading States: Spinners shown during search
- [ ] Form Validation: Zod validation for filters
- [ ] Styling: Tailwind CSS only
- [ ] Code Structure: Follows PROJECT_STANDARDS.md
- [ ] Naming Conventions: Consistent naming
- [ ] No Debug Code: No console.log
- [ ] URL State: Filters preserved in URL
- [ ] Performance: Search completes < 500ms
- [ ] Responsive: Works on mobile/tablet/desktop
- [ ] Accessibility: Keyboard navigable

---

## 🧪 Testing Scenarios

### Happy Path: Text Search
**Scenario**: Search for specific car model
- **Steps**: 
  1. Go to `/cars/search`
  2. Type "Honda" in search
  3. Results update in real-time
- **Expected Result**: Only Honda cars shown

### Happy Path: Multiple Filters
**Scenario**: Filter by category AND fuel type
- **Steps**:
  1. Select "SUV" category
  2. Select "Electric" fuel type
  3. View results
- **Expected Result**: Only electric SUVs shown

### Happy Path: Year Range
**Scenario**: Filter cars by year range
- **Steps**:
  1. Enter year min: 2020
  2. Enter year max: 2024
  3. View results
- **Expected Result**: Only 2020-2024 cars shown

### Edge Case: No Results
**Scenario**: Apply filters with no matches
- **Steps**:
  1. Search "XYZ Model"
  2. Select rare category/fuel combo
- **Expected Result**: Empty state message shown

### Error Case: API Failure
**Scenario**: Search API returns error
- **Steps**:
  1. Trigger error condition
- **Expected Result**: Error message shown with retry

---

## 📚 Dependencies

### Feature Dependencies
- **Depends on**: Car CRUD feature
  - Why: Searches car data
  
- **Blocked by**: None

### Library Dependencies
- **New packages**: None
- Uses existing: Zod, Tailwind, Axios

---

## 📌 Notes & Considerations

### Technical Considerations
- Search should be case-insensitive
- Partial matching allowed (search "hon" finds "Honda")
- Multiple selections allowed in checkboxes (OR logic)
- Year range uses inclusive boundaries

### Potential Challenges
- **Performance at scale** - Mitigation: Add pagination/limit results
- **Complex filter combinations** - Mitigation: "Clear All" button
- **URL complexity** - Mitigation: Use URLSearchParams API

### Future Enhancements
- Saved search filters
- Recent searches
- Search history
- Advanced filters (price, mileage, etc.)

---

## 🔗 Related Documentation

- See: PROJECT_STANDARDS.md
- See: QUICK_START_GUIDE.md

---

## 👥 Review Checklist

**Code Reviewer**: [Name]  
**Review Date**: [YYYY-MM-DD]  

- [ ] All acceptance criteria met
- [ ] Code follows project standards
- [ ] API integration verified
- [ ] URL params working correctly
- [ ] Performance acceptable
- [ ] Ready for merge

**Comments**:
[Reviewer comments]

---

**Template Version**: 1.0  
**Example Created**: 2026-06-21  
**Feature Status**: 🟡 In Progress
