# Authentication Implementation Guide

## Overview

This document explains the complete authentication system implementation for the Car Management application. The application is a full authentication-based car management system using React, TanStack Router, and JWT token authentication.

## Table of Contents

1. [Libraries and Dependencies](#libraries-and-dependencies)
2. [Project Structure](#project-structure)
3. [Authentication Flow](#authentication-flow)
4. [Form Validation with Zod](#form-validation-with-zod)
5. [Car Listing Feature](#car-listing-feature)
6. [File-by-File Explanation](#file-by-file-explanation)
7. [How Frontend Connects to Backend](#how-frontend-connects-to-backend)
8. [Testing the Application](#testing-the-application)
9. [UI Design and Layout](#ui-design-and-layout)
10. [Common Issues and Solutions](#common-issues-and-solutions)

## Libraries and Dependencies

### Core Libraries

**@tanstack/react-router** (v1.x)
- Purpose: Client-side routing with built-in route protection
- Why: Type-safe routing, excellent developer experience, built-in route guards
- Alternative: React Router (more common but less type-safe)

**@tanstack/router-devtools**
- Purpose: Development tools for debugging routes
- Why: Visual representation of route tree and navigation state
- Usage: Only active in development mode

**axios** (v1.x)
- Purpose: HTTP client for making API requests
- Why: Interceptors for adding authentication tokens, better error handling than fetch
- Alternative: Native fetch API (requires more manual setup)

**react** (v19.2.0) & **react-dom** (v19.2.0)
- Purpose: Core UI library
- Why: Component-based architecture, hooks for state management

**tailwindcss** (v4.1.18)
- Purpose: Utility-first CSS framework
- Why: Rapid UI development, consistent design system

**zod** (latest)
- Purpose: TypeScript-first schema validation library
- Why: Type-safe form validation, excellent error messages, schema-based validation
- Alternative: Yup, Joi (less TypeScript-focused)

### Development Dependencies

**typescript** (v5.9.3)
- Purpose: Type safety throughout the application
- Why: Catch errors at compile time, better IDE support

**vite** (v7.2.4)
- Purpose: Build tool and development server
- Why: Fast hot module replacement, optimized production builds

## Project Structure

```
src/
├── main.tsx                      # Application entry point
├── router.tsx                    # Router configuration
├── contexts/
│   └── AuthContext.tsx          # Authentication state management
├── services/
│   ├── api.ts                   # Axios instance with interceptors
│   ├── auth.ts                  # Authentication API calls
│   └── cars.ts                  # Cars API calls (NEW)
├── types/
│   ├── auth.ts                  # TypeScript interfaces for auth
│   └── car.ts                   # TypeScript interfaces for cars (NEW)
├── schemas/
│   └── auth.schema.ts           # Zod validation schemas (NEW)
├── utils/
│   └── token.ts                 # Token storage and validation utilities
├── pages/
│   ├── Login.tsx                # Login page component
│   └── Dashboard.tsx            # Protected dashboard component
├── routes/
│   ├── __root.tsx               # Root route wrapper
│   ├── index.tsx                # Index route (redirects)
│   ├── login.tsx                # Public login route
│   └── dashboard.tsx            # Protected dashboard route
└── components/
    ├── CarCard.tsx              # Individual car display card (NEW)
    ├── CarsListView.tsx         # Cars list with loading/error states (NEW)
    ├── BookCard.tsx             # Legacy (to be replaced)
    └── BooksHeader.tsx          # Legacy (to be replaced)
```

## Authentication Flow

### 1. Initial Application Load

When a user first opens the application:

1. **main.tsx** renders the application wrapped in `AuthProvider`
2. **AuthContext** checks `localStorage` for existing token and user data
3. If valid token exists and not expired:
   - User is automatically logged in
   - State is restored from localStorage
4. If no token or expired:
   - User remains logged out
   - Auth state is cleared

### 2. Routing and Redirection

The router uses TanStack Router's `beforeLoad` hook for protection:

1. User navigates to `/` (root)
   - Route checks authentication status
   - Authenticated: Redirect to `/dashboard`
   - Not authenticated: Redirect to `/login`

2. User tries to access `/dashboard` directly
   - `beforeLoad` hook checks for token in localStorage
   - If no token: Redirect to `/login`
   - If token exists: Allow access

3. User navigates to `/login` while authenticated
   - `beforeLoad` hook detects existing token
   - Redirect to `/dashboard`

### 3. Login Process

Step-by-step login flow:

1. **User Input**
   - User enters email and password in Login.tsx
   - Zod schema validates input (required fields, email format, password length)

2. **Form Submission**
   - Login form calls `handleSubmit` function
   - Validates data using `loginSchema.parse()`
   - If validation passes, calls `login` function from AuthContext with validated credentials

3. **API Request**
   - AuthContext calls `authService.login(credentials)`
   - authService uses axios to POST to `/auth/login`
   - Full URL: `http://localhost:3000/api/auth/login`

4. **Backend Response**
   ```json
   {
     "message": "Login successful",
     "user": {
       "id": "6ef5fd54-1b92-49c9-9b6f-4fc6f288135d",
       "email": "user256@email.com",
       "username": "user256",
       "first_name": "User",
       "last_name": "Last256",
       "created_at": "2026-06-08T20:31:20.769Z"
     },
     "token": "eyJhbGciOiJIUzI1NiJ9..."
   }
   ```

5. **Token Storage**
   - Token saved to `localStorage` under key `auth_token`
   - User object saved to `localStorage` under key `auth_user`
   - AuthContext state updated with user and token

6. **Navigation**
   - On successful login, navigate to `/dashboard`
   - Dashboard displays user information and car management options

### 4. Authenticated Requests

After login, all API requests automatically include the token:

1. **Request Interceptor** (in api.ts)
   - Before each request, interceptor runs
   - Retrieves token from localStorage
   - Adds `Authorization: Bearer {token}` header

2. **Backend Verification**
   - Backend receives request with Authorization header
   - Verifies JWT token signature
   - Extracts user information from token
   - Processes request if token valid

3. **Response Interceptor** (in api.ts)
   - If backend returns 401 Unauthorized
   - Token is invalid or expired
   - Clear localStorage
   - Redirect to login page

### 5. Logout Process

1. User clicks logout button in Dashboard
2. `handleLogout` function called
3. `logout()` from AuthContext executes:
   - Removes token from localStorage
   - Removes user from localStorage
   - Clears auth state (user and token set to null)
4. Navigate to `/login`
5. User must login again to access protected routes

### 6. Token Expiration Handling

Automatic handling of expired tokens:

1. **On App Load**
   - AuthContext checks if token exists in localStorage
   - Decodes JWT to extract expiration time (`exp` field)
   - Compares with current time
   - If expired: Clear storage and set unauthenticated state

2. **During API Requests**
   - If backend rejects request with 401
   - Response interceptor catches error
   - Clears authentication state
   - Redirects to login

## Form Validation with Zod

### What is Zod?

Zod is a TypeScript-first schema validation library that provides:
- **Type-safe validation**: Schemas automatically generate TypeScript types
- **Clear error messages**: Easy to display user-friendly validation errors
- **Simple syntax**: Declarative and easy to read
- **Zero dependencies**: Lightweight and fast

### Why Use Zod Instead of Manual Validation?

**Before Zod** (Manual validation):
```typescript
if (!email || !password) {
  setError('Please enter both fields');
  return;
}
if (!email.includes('@')) {
  setError('Invalid email');
  return;
}
```

**Problems with manual validation**:
- Code duplication across forms
- Hard to maintain consistent error messages
- No type safety for form data
- Validation logic mixed with component logic

**After Zod** (Schema-based validation):
```typescript
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email'),
  password: z.string().min(1, 'Password is required').min(6, 'Too short'),
});

// Validate and get typed data
const validatedData = loginSchema.parse({ email, password });
```

**Benefits**:
- Single source of truth for validation rules
- Reusable schemas
- Automatic TypeScript type generation
- Better error handling
- Cleaner component code

### How It Works in Login.tsx

**1. Schema Definition** (src/schemas/auth.schema.ts):
```typescript
import { z } from 'zod';

// Define validation rules
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')           // Must not be empty
    .email('Please enter a valid email'),  // Must be valid email format
  password: z
    .string()
    .min(1, 'Password is required')        // Must not be empty
    .min(6, 'Password must be at least 6 characters'), // Minimum length
});

// Automatically generate TypeScript type from schema
export type LoginFormData = z.infer<typeof loginSchema>;
```

**2. Using Schema in Component** (src/pages/Login.tsx):
```typescript
import { loginSchema } from '../schemas/auth.schema';
import { ZodError } from 'zod';

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setError('');

  try {
    // Validate form data against schema
    const validatedData = loginSchema.parse({ email, password });
    
    // If validation passes, data is type-safe and validated
    await login(validatedData);  // validatedData is type LoginFormData
    navigate({ to: '/dashboard' });
    
  } catch (err: any) {
    // Handle validation errors
    if (err instanceof ZodError) {
      // Get first error message
      const firstError = err.issues[0];
      setError(firstError.message);  // Display user-friendly message
      return;
    }
    
    // Handle other errors (API, network, etc.)
    setError(err.response?.data?.message || 'Login failed');
  }
};
```

**Student Notes**:
- `.parse()` throws ZodError if validation fails
- `err.issues` is an array of all validation errors
- `err.issues[0].message` contains the custom error message we defined
- Type inference (`z.infer`) automatically creates TypeScript types from schemas
- All validation logic is centralized in the schema file
- Easy to test validation rules separately from components

### Common Zod Validation Rules

```typescript
// String validations
z.string()                    // Must be a string
  .min(5, 'Too short')       // Minimum length
  .max(100, 'Too long')      // Maximum length
  .email('Invalid email')    // Email format
  .url('Invalid URL')        // URL format
  .regex(/^[A-Z]/, 'Must start with capital') // Custom pattern

// Number validations
z.number()                    // Must be a number
  .min(0, 'Must be positive') // Minimum value
  .max(100, 'Too large')     // Maximum value
  .int('Must be integer')    // Integer only
  .positive('Must be positive') // Greater than 0

// Optional and nullable
z.string().optional()         // Field is optional
z.string().nullable()         // Can be null
z.string().default('hello')   // Default value if empty

// Object validations
z.object({
  name: z.string(),
  age: z.number().min(18),
})

// Array validations
z.array(z.string())           // Array of strings
z.array(z.number()).min(1)    // At least one item
```

**When to Use Zod**:
- Login/signup forms
- User profile updates
- Any form with validation requirements
- API request/response validation
- Configuration validation

**Future Usage**:
- All new forms in this project will use Zod
- Create schema files in `src/schemas/` for each feature
- Follow the pattern: `{feature}.schema.ts` (e.g., `car.schema.ts`, `profile.schema.ts`)

## Car Listing Feature

The application now displays a list of cars from the backend API, demonstrating how authenticated requests work in practice.

### Overview

After logging in, users can:
1. View total count of registered cars in dashboard
2. Navigate to cars list view
3. See all cars with images, details, and categories
4. Handle loading and error states gracefully

### Architecture

**Data Flow**:
```
Dashboard (click "View Cars")
  → Updates state (setActiveView)
  → Renders CarsListView component
  → CarsListView receives: cars, loading, error, callbacks
  → Maps each car to CarCard component
  → CarCard displays individual car information
```

### API Integration

**Endpoint**: `GET /api/cars`

**Request** (automatic token inclusion):
```http
GET http://localhost:3000/api/cars
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

**Response**:
```json
[
  {
    "id": "uuid",
    "model": "Camry",
    "year": 2024,
    "description": "Reliable sedan",
    "imageUrl": "http://localhost:3000/uploads/abc123.jpg",
    "created_at": "2026-06-21T10:00:00Z",
    "updated_at": "2026-06-21T10:00:00Z",
    "user_id": "uuid",
    "brand_id": "uuid",
    "category_id": "uuid",
    "fuel_type_id": "uuid",
    "brand": {
      "id": "uuid",
      "name": "Toyota"
    },
    "category": {
      "id": "uuid",
      "name": "Sedan"
    },
    "fuelType": {
      "id": "uuid",
      "name": "Gasoline"
    }
  }
]
```

### Type Definitions (src/types/car.ts)

```typescript
// Database entities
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

// Main car interface matching API response
export interface Car {
  id: string;
  model: string;
  year: number;
  description: string;
  imageUrl: string | null;  // Can be null if no image uploaded
  created_at: string;
  updated_at: string;
  user_id: string;
  brand_id: string;
  category_id: string;
  fuel_type_id: string;
  // Related entities (populated by backend)
  brand: Brand;
  category: Category;
  fuelType: FuelType;
}

// Type for API response (array of cars)
export type CarsResponse = Car[];
```

**Student Notes**:
- Interfaces match backend database structure exactly
- `imageUrl` is nullable because not all cars may have images
- Related entities (`brand`, `category`, `fuelType`) are populated by backend JOINs
- Using separate interfaces for related entities makes code more maintainable

### Cars Service (src/services/cars.ts)

```typescript
import { apiClient } from './api';
import type { CarsResponse } from '../types/car';

export const carsService = {
  // Fetch all cars for authenticated user
  async getCars(): Promise<CarsResponse> {
    const response = await apiClient.get<CarsResponse>('/cars');
    return response.data;
  },
  
  // Future: Add car
  // async createCar(data: CreateCarData): Promise<Car> { ... }
  
  // Future: Update car
  // async updateCar(id: string, data: UpdateCarData): Promise<Car> { ... }
  
  // Future: Delete car
  // async deleteCar(id: string): Promise<void> { ... }
};
```

**Student Notes**:
- Uses `apiClient` so token is automatically included
- TypeScript generic `<CarsResponse>` provides type safety
- Returns `response.data` to unwrap axios response
- Service pattern keeps API calls separate from components
- Easy to add more car operations in the future

### Dashboard Integration

**State Management**:
```typescript
const [cars, setCars] = useState<Car[]>([]);
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
const [activeView, setActiveView] = useState<'overview' | 'cars-list'>('overview');
```

**Fetching Cars**:
```typescript
const fetchCars = async () => {
  setIsLoading(true);
  setError(null);
  try {
    const data = await carsService.getCars();
    setCars(data);  // Store in state
  } catch (err: any) {
    const errorMessage = err.response?.data?.message || 
                        err.message || 
                        'Failed to load cars';
    setError(errorMessage);
  } finally {
    setIsLoading(false);  // Always runs, even if error
  }
};

// Fetch on component mount
useEffect(() => {
  fetchCars();
}, []); // Empty dependency array = run once
```

**View Switching**:
```typescript
// In overview mode: show dashboard
if (activeView === 'overview') {
  return <div>Dashboard content with car count: {cars.length}</div>;
}

// In cars-list mode: show full list
if (activeView === 'cars-list') {
  return (
    <CarsListView
      cars={cars}
      isLoading={isLoading}
      error={error}
      onRetry={fetchCars}
      onBack={() => setActiveView('overview')}
    />
  );
}
```

**Student Notes**:
- `finally` block ensures loading state is cleared even if API fails
- `useEffect` with empty deps runs once when component mounts
- View state pattern allows easy switching between dashboard and list
- Passing callbacks (`onRetry`, `onBack`) keeps child components simple

### CarCard Component (src/components/CarCard.tsx)

**Purpose**: Display individual car information in a card layout

```typescript
import type { Car } from '../types/car';

interface CarCardProps {
  car: Car;  // Single car object
}

const CarCard = ({ car }: CarCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Image Section */}
      <div className="aspect-video bg-gray-200">
        {car.imageUrl ? (
          // If car has image, display it
          <img
            src={car.imageUrl}
            alt={`${car.brand.name} ${car.model}`}
            className="w-full h-full object-cover"
          />
        ) : (
          // Fallback: SVG placeholder if no image
          <svg className="w-full h-full text-gray-400">
            {/* Car icon SVG */}
          </svg>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-4">
        {/* Brand + Model */}
        <h3 className="text-lg font-semibold text-gray-900">
          {car.brand.name} {car.model}
        </h3>
        
        {/* Year */}
        <p className="text-sm text-gray-600">{car.year}</p>
        
        {/* Description (max 2 lines) */}
        <p className="text-sm text-gray-700 mt-2 line-clamp-2">
          {car.description}
        </p>
        
        {/* Category and Fuel Type Badges */}
        <div className="flex gap-2 mt-3">
          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
            {car.category.name}
          </span>
          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
            {car.fuelType.name}
          </span>
        </div>
      </div>
    </div>
  );
};
```

**Student Notes**:
- Conditional rendering: `car.imageUrl ? <img> : <svg>`
- `line-clamp-2` (Tailwind) truncates text after 2 lines
- `aspect-video` maintains 16:9 ratio for images
- `object-cover` ensures image fills container without distortion
- Colored badges use Tailwind color classes for visual distinction

### CarsListView Component (src/components/CarsListView.tsx)

**Purpose**: Container for cars list with loading/error/empty states

```typescript
interface CarsListViewProps {
  cars: Car[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;    // Function to retry loading
  onBack: () => void;     // Function to go back to dashboard
}

const CarsListView = ({ cars, isLoading, error, onRetry, onBack }: CarsListViewProps) => {
  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <button onClick={onBack}>← Back to Dashboard</button>
          <h2 className="text-2xl font-bold mb-6">All Registered Cars</h2>
          {/* Animated spinner */}
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <button onClick={onBack}>← Back to Dashboard</button>
          <h2 className="text-2xl font-bold mb-6">All Registered Cars</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold text-red-900 mb-2">
              Failed to Load Cars
            </h3>
            <p className="text-red-700 mb-4">{error}</p>
            <button onClick={onRetry}>Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  // Empty State
  if (cars.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <button onClick={onBack}>← Back to Dashboard</button>
          <h2 className="text-2xl font-bold mb-6">All Registered Cars</h2>
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Cars Found</h3>
            <p className="text-gray-600 mb-4">
              There are no registered cars yet.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Success State: Display Cars Grid
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header with back button and refresh */}
        <div className="flex justify-between items-center mb-6">
          <button onClick={onBack}>← Back to Dashboard</button>
          <button onClick={onRetry}>Refresh</button>
        </div>
        
        <h2 className="text-2xl font-bold mb-6">
          All Registered Cars ({cars.length})
        </h2>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};
```

**Student Notes**:
- Multiple return statements for different states (loading, error, empty, success)
- Early returns make code easier to read (guard clauses pattern)
- Responsive grid: 1 column mobile, 2 tablet, 3 laptop, 4 desktop
- Always use `key` prop when mapping arrays (React requirement)
- `car.id` is unique, perfect for key prop
- Callbacks allow parent to control behavior (separation of concerns)

### CORS Configuration for Images

**Problem**: Images are served from backend (`http://localhost:3000/uploads/`) but frontend is on different port (`http://localhost:5173`). Browsers block cross-origin image loading by default.

**Solution**: Backend must configure CORS for static file serving

**Backend Fix** (Express.js app.ts):
```typescript
import helmet from 'helmet';
import cors from 'cors';

// Global CORS for API
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// Configure Helmet to allow cross-origin resources
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Serve uploads folder
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
```

**Why This Works**:
- `cors()` middleware adds `Access-Control-Allow-Origin` header to responses
- `helmet({ crossOriginResourcePolicy: "cross-origin" })` allows images to be loaded from different origin
- Without this, browser blocks images with `ERR_BLOCKED_BY_RESPONSE.NotSameOrigin` error

**Student Notes**:
- CORS errors happen in the browser, not the backend
- Status 200 but blocked = CORS headers missing
- Helmet is security middleware that can restrict cross-origin resources
- Always configure both API CORS and static file CORS

## File-by-File Explanation

### src/main.tsx

**Purpose**: Application entry point

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import { router } from './router'
```

**Key Changes**:
- Removed static `App` component
- Added `AuthProvider` wrapper for auth state management
- Added `RouterProvider` with configured router
- Order matters: AuthProvider wraps RouterProvider so routes can access auth context

**Student Notes**:
- `StrictMode` helps catch potential problems during development
- React 19 uses `createRoot` API for concurrent features
- Providers wrap the app to make context available to all components

### src/types/auth.ts

**Purpose**: TypeScript type definitions for authentication

```typescript
export interface User {
  id: string;
  email: string;
  username: string;
  first_name: string;
  last_name: string;
  created_at: string;
}
```

**Why Type Definitions Matter**:
- Matches backend response structure exactly
- TypeScript catches mismatches at compile time
- Provides autocomplete in IDE
- Documents expected data shape

**Student Notes**:
- Always create interfaces that match your API responses
- Use `type` keyword for imports to distinguish from runtime code
- Field names must match backend exactly (snake_case vs camelCase)

### src/utils/token.ts

**Purpose**: Utilities for token storage and validation

**Token Storage Functions**:
```typescript
export const tokenStorage = {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },
  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  },
  // ...
}
```

**Why localStorage**:
- Persists across browser sessions
- Alternative: sessionStorage (cleared when tab closes)
- Alternative: Memory only (lost on refresh)

**JWT Decoding**:
```typescript
export const decodeToken = (token: string): { exp: number } | null => {
  try {
    const payload = token.split('.')[1];  // Get middle part of JWT
    const decoded = JSON.parse(atob(payload));  // Base64 decode
    return decoded;
  } catch (error) {
    return null;
  }
};
```

**Student Notes**:
- JWT structure: `header.payload.signature`
- Payload is Base64 encoded (not encrypted)
- Never store sensitive data in JWT payload
- `atob()` decodes Base64 strings
- Always wrap in try-catch (tokens can be malformed)

### src/services/api.ts

**Purpose**: Configured axios instance with interceptors

**Base Configuration**:
```typescript
export const apiClient = axios.create({
  baseURL: API_BASE_URL,  // http://localhost:3000/api
  headers: {
    'Content-Type': 'application/json',
  },
});
```

**Request Interceptor** (adds token to every request):
```typescript
apiClient.interceptors.request.use(
  (config) => {
    const token = tokenStorage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
```

**Why Interceptors**:
- Avoid repeating token logic in every API call
- Centralized error handling
- Automatically add headers to all requests

**Response Interceptor** (handles 401 errors):
```typescript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
```

**Student Notes**:
- Interceptors run before request sent and after response received
- Can modify request/response or handle errors globally
- `Bearer` is standard token prefix for JWT authentication
- 401 status code means "Unauthorized" - invalid/expired token

### src/services/auth.ts

**Purpose**: Authentication-specific API calls

```typescript
export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },
};
```

**Student Notes**:
- Uses the configured `apiClient` (gets interceptors automatically)
- TypeScript generics `<LoginResponse>` provide type safety
- `response.data` contains the actual data (axios wraps in response object)
- Async/await makes promise handling cleaner
- Full URL becomes: `http://localhost:3000/api/auth/login`

### src/contexts/AuthContext.tsx

**Purpose**: Global authentication state management using React Context API

**Context Creation**:
```typescript
const AuthContext = createContext<AuthContextType | undefined>(undefined);
```

**Custom Hook for Easy Access**:
```typescript
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
```

**State Management**:
```typescript
const [user, setUser] = useState<User | null>(null);
const [token, setToken] = useState<string | null>(null);
const [isLoading, setIsLoading] = useState(true);
```

**Initialization Effect** (runs once on mount):
```typescript
useEffect(() => {
  const initAuth = () => {
    const storedToken = tokenStorage.getToken();
    const storedUser = tokenStorage.getUser();

    if (storedToken && storedUser) {
      if (isTokenExpired(storedToken)) {
        tokenStorage.clear();
        setIsLoading(false);
        return;
      }
      // Restore authentication state
      const parsedUser = JSON.parse(storedUser);
      setToken(storedToken);
      setUser(parsedUser);
    }
    setIsLoading(false);
  };
  initAuth();
}, []);
```

**Login Function**:
```typescript
const login = async (credentials: LoginCredentials) => {
  setIsLoading(true);
  try {
    const response = await authService.login(credentials);
    tokenStorage.setToken(response.token);
    tokenStorage.setUser(JSON.stringify(response.user));
    setToken(response.token);
    setUser(response.user);
  } catch (error) {
    throw error;  // Let component handle error display
  } finally {
    setIsLoading(false);
  }
};
```

**Student Notes**:
- Context API provides global state without prop drilling
- Custom hook simplifies usage and adds error checking
- `isLoading` prevents UI flicker during auth check
- Store both token and user for offline access
- Error thrown to component allows custom error messages
- `finally` always runs (even if error) - good for cleanup

### src/pages/Login.tsx

**Purpose**: Login form UI with Zod validation

**Form State**:
```typescript
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [error, setError] = useState('');
```

**Form Submission Handler** (with Zod):
```typescript
import { loginSchema } from '../schemas/auth.schema';
import { ZodError } from 'zod';

const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();  // Prevent page reload
  setError('');

  try {
    // Zod validation - throws ZodError if invalid
    const validatedData = loginSchema.parse({ email, password });
    
    // If validation passes, attempt login
    await login(validatedData);
    navigate({ to: '/dashboard' });
    
  } catch (err: any) {
    // Handle Zod validation errors
    if (err instanceof ZodError) {
      const firstError = err.issues[0];
      setError(firstError.message);
      return;
    }
    
    // Handle API/login errors
    const errorMessage = err.response?.data?.message || 
                        err.message || 
                        'Login failed. Please try again.';
    setError(errorMessage);
  }
};
```

**Student Notes**:
- Zod validation replaces manual checks
- `.parse()` returns validated data if valid, throws if invalid
- `err.issues[0]` contains first validation error
- Validation errors handled separately from API errors
- Controlled inputs (React manages input values)
- `e.preventDefault()` stops form from refreshing page
- Try-catch handles both validation and API errors
- Optional chaining (`?.`) prevents errors if response is undefined
- Navigate after successful login (programmatic navigation)

### src/pages/Dashboard.tsx

**Purpose**: Protected dashboard page showing user info and car management

**Accessing Auth Context**:
```typescript
const { user, logout } = useAuth();
const navigate = useNavigate();
```

**Logout Handler**:
```typescript
const handleLogout = () => {
  logout();
  navigate({ to: '/login' });
};
```

**Displaying User Data**:
```typescript
<div>
  <span className="font-medium text-gray-700">Username:</span>
  <span className="ml-2 text-gray-900">{user?.username}</span>
</div>
```

**Student Notes**:
- `useAuth()` hook provides access to global auth state
- Optional chaining (`user?.username`) prevents errors if user is null
- Simple logout: clear state and redirect
- This page only renders if user is authenticated (route protection)

### src/routes/__root.tsx

**Purpose**: Root wrapper for all routes

```typescript
export const Route = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
});
```

**Student Notes**:
- `Outlet` renders child routes
- Similar to `children` prop in React Router
- DevTools only appear in development
- Root route is parent of all other routes

### src/routes/login.tsx

**Purpose**: Public login route with redirect if authenticated

```typescript
export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/login',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (token) {
      throw redirect({ to: '/dashboard' });
    }
  },
  component: Login,
});
```

**Student Notes**:
- `beforeLoad` runs before component renders
- Check token directly from storage (faster than context)
- `throw redirect` is TanStack Router's way to redirect
- Prevents logged-in users from seeing login page

### src/routes/dashboard.tsx

**Purpose**: Protected route requiring authentication

```typescript
export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/dashboard',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
  component: Dashboard,
});
```

**Student Notes**:
- Same pattern as login route but inverted logic
- No token means redirect to login
- This is route-level protection (guards the entire route)
- Component never renders if user not authenticated

### src/routes/index.tsx

**Purpose**: Root path handler with smart redirection

```typescript
export const Route = createRoute({
  getParentRoute: () => RootRoute,
  path: '/',
  beforeLoad: () => {
    const token = tokenStorage.getToken();
    if (token) {
      throw redirect({ to: '/dashboard' });
    } else {
      throw redirect({ to: '/login' });
    }
  },
});
```

**Student Notes**:
- No component defined (always redirects)
- Smart routing: sends user to appropriate page
- Good UX: user never sees empty home page

### src/router.tsx

**Purpose**: Router configuration combining all routes

```typescript
const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  dashboardRoute,
]);

export const router = createRouter({ routeTree });
```

**TypeScript Declaration**:
```typescript
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
```

**Student Notes**:
- Route tree defines parent-child relationships
- All routes are children of root route
- TypeScript declaration provides type safety in components
- Router instance is singleton (created once)

## How Frontend Connects to Backend

### Configuration

**Backend URL** is configured in `src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:3000/api';
```

**To Change Backend URL**:
1. For development: Modify `API_BASE_URL` in `api.ts`
2. For production: Use environment variables

Example with environment variables:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
```

Then create `.env` file:
```
VITE_API_URL=https://your-production-api.com/api
```

### API Endpoints

Currently implemented:
- **POST /auth/login** - User authentication

Future endpoints for car management:
- **GET /cars** - List all cars
- **POST /cars** - Add new car
- **PUT /cars/:id** - Update car
- **DELETE /cars/:id** - Delete car

### Request Format

All requests include:
1. **Content-Type**: `application/json` (set in axios config)
2. **Authorization**: `Bearer {token}` (added by interceptor after login)

Example request to protected endpoint:
```
POST /api/cars
Headers:
  Content-Type: application/json
  Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
Body:
  {
    "make": "Toyota",
    "model": "Camry",
    "year": 2024
  }
```

### Expected Backend Response Format

**Login Success**:
```json
{
  "message": "Login successful",
  "user": {
    "id": "uuid",
    "email": "user@email.com",
    "username": "username",
    "first_name": "First",
    "last_name": "Last",
    "created_at": "2026-06-08T20:31:20.769Z"
  },
  "token": "jwt.token.here"
}
```

**Login Error**:
```json
{
  "message": "Invalid credentials"
}
```
Status: 401 Unauthorized

**Token Expired/Invalid**:
```json
{
  "message": "Token expired"
}
```
Status: 401 Unauthorized

### CORS Considerations

Backend must allow frontend origin:
```javascript
// Backend CORS config (example for Express.js)
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

For production, update origin to production domain.

## Testing the Application

### Prerequisites

1. Backend API running at `http://localhost:3000`
2. Test user credentials available
3. Browser with DevTools

### Step-by-Step Testing

**1. Initial Load**
- Open `http://localhost:5173`
- Should redirect to `/login`
- Check: URL changed to `/login`

**2. Login with Invalid Credentials**
- Enter: `wrong@email.com` / `wrongpassword`
- Click "Sign In"
- Should see: Error message from backend
- Check: Network tab shows 401 response

**3. Login with Valid Credentials**
- Enter: `user256@email.com` / correct password
- Click "Sign In"
- Should redirect to `/dashboard`
- Check: User info displayed correctly

**4. Verify Token Storage**
- Open DevTools > Application tab
- Navigate to Local Storage > `http://localhost:5173`
- Should see: `auth_token` and `auth_user` keys
- Check: Token is JWT format (three parts separated by dots)

**5. Test Persistence**
- Refresh page (F5)
- Should remain on `/dashboard`
- User info should still display
- Check: No login required

**6. Test Protected Route**
- Click logout
- Try navigating to `/dashboard` manually
- Should redirect to `/login`
- Check: Cannot access dashboard while logged out

**7. Test Token in API Requests**
- Login again
- Open Network tab in DevTools
- Make any API request
- Check: Request headers include `Authorization: Bearer {token}`

**8. Logout**
- Click logout button
- Should redirect to `/login`
- Check: localStorage cleared (auth_token removed)

### Testing with Browser DevTools

**Console Commands for Testing**:

Check if token exists:
```javascript
localStorage.getItem('auth_token')
```

Manually clear authentication:
```javascript
localStorage.clear()
location.reload()
```

Decode token payload:
```javascript
const token = localStorage.getItem('auth_token');
const payload = JSON.parse(atob(token.split('.')[1]));
console.log(payload);
```

Check token expiration:
```javascript
const token = localStorage.getItem('auth_token');
const payload = JSON.parse(atob(token.split('.')[1]));
const expiryDate = new Date(payload.exp * 1000);
console.log('Token expires:', expiryDate);
```

## UI Design and Layout

### Design System

The application uses Tailwind CSS for styling with a consistent design system:

**Colors**:
- Primary: Indigo (buttons, links, accents)
- Success: Green (fuel type badges)
- Info: Blue (category badges)
- Danger: Red (error messages, logout)
- Neutral: Gray scale (text, backgrounds, borders)

**Layout Philosophy**:
- Clean, modern interface
- Consistent spacing and padding
- Responsive design (mobile-first)
- Clear visual hierarchy
- Accessible color contrast

### Container Sizing

**Purpose**: Prevent content from stretching too wide on large screens

**Implementation**:
- Used `max-w-5xl` (1024px maximum width)
- Centers content with `mx-auto` (horizontal margin auto)
- Responsive padding: `px-4 sm:px-6 lg:px-8`

**Why This Matters**:
- Improves readability (text lines shouldn't be too long)
- Better visual balance on large monitors
- Professional appearance
- Follows web design best practices

**Before** (too wide):
```tsx
<div className="max-w-7xl mx-auto px-4"> {/* 1280px - too wide */}
  {content}
</div>
```

**After** (more compact):
```tsx
<div className="max-w-5xl mx-auto px-4"> {/* 1024px - better */}
  {content}
</div>
```

**Applied to**:
- Dashboard header and main content
- CarsListView container
- All page layouts

**Student Notes**:
- `max-w-{size}` sets maximum width but allows smaller on small screens
- Tailwind width classes: `max-w-sm` (384px), `max-w-md` (448px), `max-w-lg` (512px), `max-w-xl` (576px), `max-w-2xl` (672px), `max-w-3xl` (768px), `max-w-4xl` (896px), `max-w-5xl` (1024px), `max-w-6xl` (1152px), `max-w-7xl` (1280px)
- Choose based on content type: forms (smaller), dashboards (medium), data tables (larger)

### Login Screen Design

**Compact Layout**:
- Card width: `max-w-sm` (384px) - smaller than default
- Padding: `p-6` (reduced from `p-8`)
- Heading: `text-2xl` (reduced from `text-3xl`)
- Form spacing: `space-y-4` (reduced from `space-y-6`)
- Bottom margin: `mt-4` (reduced from `mt-6`)

**Design Choices**:
```tsx
<div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
  {/* Full height with gradient background */}
  
  <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm">
    {/* Compact white card with subtle shadow */}
    
    <div className="text-center mb-6">
      {/* Centered header section */}
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
      <p className="text-sm text-gray-600">Sign in to manage your cars</p>
    </div>
    
    <form className="space-y-4">
      {/* Form fields with consistent spacing */}
    </form>
  </div>
</div>
```

**Student Notes**:
- Gradient backgrounds use `bg-linear-to-br` (diagonal from top-left to bottom-right)
- `shadow-xl` creates depth separation from background
- Reduced sizing creates a more focused, professional login experience
- Text hierarchy: `text-2xl` > `text-sm` (clear visual priority)

### Responsive Grid System

**Dashboard Navigation Cards**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* 
    Mobile: 1 column (stacked)
    Tablet (md): 2 columns
    Desktop (lg+): 4 columns
  */}
</div>
```

**Cars Grid**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {/*
    Mobile: 1 column
    Tablet (md): 2 columns
    Laptop (lg): 3 columns
    Desktop (xl): 4 columns
  */}
</div>
```

**Breakpoints**:
- `sm`: 640px and up (small tablets)
- `md`: 768px and up (tablets)
- `lg`: 1024px and up (laptops)
- `xl`: 1280px and up (desktops)
- `2xl`: 1536px and up (large desktops)

**Student Notes**:
- Mobile-first: base styles apply to mobile, then override at larger sizes
- `gap-6` adds consistent spacing between grid items
- Grid automatically adjusts to screen size
- Always test responsive design at different breakpoints

### Loading States

**Spinner Animation**:
```tsx
<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600">
  {/* Empty div with rotating border */}
</div>
```

**How It Works**:
- `animate-spin`: Tailwind animation class (360° rotation)
- `rounded-full`: Makes circle shape
- `border-b-2`: Bottom border only (creates rotating arc effect)
- `border-indigo-600`: Primary color for brand consistency

**Why This Approach**:
- Pure CSS (no images or icons needed)
- Lightweight and fast
- Customizable colors and sizes
- Works everywhere (no external dependencies)

### Error State Styling

**Design Pattern**:
```tsx
<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
  {error}
</div>
```

**Color System**:
- Background: `bg-red-50` (very light red, not jarring)
- Border: `border-red-200` (subtle definition)
- Text: `text-red-700` (darker red, good contrast)

**Alternatives for Other Message Types**:
- Success: `bg-green-50 border-green-200 text-green-700`
- Warning: `bg-yellow-50 border-yellow-200 text-yellow-700`
- Info: `bg-blue-50 border-blue-200 text-blue-700`

**Student Notes**:
- Light backgrounds with darker text ensures readability
- Borders add visual containment
- `rounded-lg` softens appearance (friendlier than sharp corners)
- Consistent padding: `px-4 py-3` (horizontal 16px, vertical 12px)

### Empty States

**Car Icon SVG** (when no image available):
```tsx
<svg className="w-full h-full text-gray-400" /* ... */>
  {/* Car icon paths */}
</svg>
```

**Empty List Message**:
```tsx
<div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
  <svg className="mx-auto h-16 w-16 text-gray-400">
    {/* Icon */}
  </svg>
  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Cars Found</h3>
  <p className="text-gray-600 mb-4">
    There are no registered cars yet.
  </p>
</div>
```

**Design Principles**:
- Center-aligned content for empty states
- Large icons to fill visual space
- Helpful messaging (not just "No data")
- Neutral colors (gray) - not alarming
- Generous padding to avoid cramped appearance

**Student Notes**:
- Empty states are important UX - never leave users confused
- Provide context and next steps when possible
- Gray indicates neutral/inactive state (not error)
- Icons help users understand what's missing

### Button Styling Patterns

**Primary Button** (main actions):
```tsx
<button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg 
                   hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 
                   disabled:bg-gray-400 disabled:cursor-not-allowed transition">
  Sign In
</button>
```

**States**:
- Default: `bg-indigo-600` (primary color)
- Hover: `hover:bg-indigo-700` (darker on mouse over)
- Focus: `focus:ring-4 focus:ring-indigo-300` (accessibility ring)
- Disabled: `disabled:bg-gray-400` (grayed out when loading)

**Secondary Button** (back, cancel):
```tsx
<button className="text-indigo-600 hover:text-indigo-800 flex items-center gap-2">
  <span>←</span> Back to Dashboard
</button>
```

**Danger Button** (logout, delete):
```tsx
<button className="bg-red-600 text-white px-4 py-2 rounded-lg 
                   hover:bg-red-700 transition">
  Logout
</button>
```

**Student Notes**:
- `transition` class smoothly animates color changes
- `focus:ring` improves keyboard navigation accessibility
- `disabled:cursor-not-allowed` shows users button can't be clicked
- Consistent `rounded-lg` across all buttons
- `px-4 py-2` is standard button padding

### Badge Components

**Category/FuelType Badges**:
```tsx
{/* Category - Blue */}
<span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
  {car.category.name}
</span>

{/* Fuel Type - Green */}
<span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
  {car.fuelType.name}
</span>
```

**Color Coding**:
- Blue: Categories (sedan, SUV, truck)
- Green: Fuel types (gasoline, electric, hybrid)
- Consistent pattern: light background (`-100`) + dark text (`-800`)

**Why Small Text** (`text-xs`):
- Badges are secondary information
- Smaller size indicates lower priority in visual hierarchy
- Helps distinguish from main content

**Student Notes**:
- Badges are for labels/tags/metadata
- Use consistent colors for same types of information
- `px-2 py-1` is typical badge padding (compact)
- Light background + dark text = good contrast

## Common Issues and Solutions

### Issue: "Module does not provide export"

**Symptom**: Browser console shows TypeScript import errors

**Solution**:
1. Clear Vite cache: `rm -rf node_modules/.vite`
2. Restart dev server
3. Hard refresh browser: `Ctrl + Shift + R`
4. Use explicit type imports: `import type { ... }`

### Issue: Port 5173 already in use

**Symptom**: Vite starts on different port

**Solution**:
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

### Issue: 401 Unauthorized on all requests

**Symptom**: All API requests fail with 401

**Check**:
1. Token exists in localStorage
2. Token not expired
3. Authorization header present in requests
4. Backend accepts Bearer token format

### Issue: CORS errors

**Symptom**: "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution**: Backend must enable CORS for frontend origin
```javascript
// Backend fix
app.use(cors({ origin: 'http://localhost:5173' }));
```

### Issue: Images blocked by CORS (ERR_BLOCKED_BY_RESPONSE.NotSameOrigin)

**Symptom**: Car images return 200 OK but browser blocks them with CORS error

**Cause**: Static files (images) served from backend need separate CORS configuration

**Solution**: Configure Helmet to allow cross-origin resources
```javascript
// Backend fix (Express.js)
import helmet from 'helmet';

// Allow cross-origin resources
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Then serve static files
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
```

**Why This Works**:
- Helmet by default restricts cross-origin resource loading
- Setting `crossOriginResourcePolicy: "cross-origin"` allows images from different origin
- Must be configured before serving static files

**Student Notes**:
- Images are served as static files, not API responses
- API CORS and static file CORS are configured separately
- Status 200 but blocked = CORS headers issue, not authentication
- Always restart backend after CORS configuration changes

### Issue: Token persists after logout

**Symptom**: User stays logged in after clicking logout

**Check**:
1. `logout()` function calls `tokenStorage.clear()`
2. Browser not caching localStorage
3. Navigation happens after logout

### Issue: Infinite redirect loop

**Symptom**: Browser keeps redirecting between login and dashboard

**Check**:
1. `beforeLoad` logic is correct
2. Token validation works properly
3. No conflicting redirects in routes

## Next Steps

After understanding the authentication system, the next features to implement are:

### 1. Car List Page
- GET request to `/cars` endpoint
- Display cars in table or cards
- Use authenticated API call (token automatically included)

### 2. Add Car Form
- POST request to `/cars` endpoint
- Form with car details (make, model, year, etc.)
- Success: Refresh car list and show success message

### 3. Edit Car
- GET single car: `/cars/:id`
- Update with PUT request to `/cars/:id`
- Pre-populate form with existing data

### 4. Delete Car
- DELETE request to `/cars/:id`
- Confirmation dialog before deletion
- Update list after successful deletion

### 5. Enhanced Features
- Search/filter cars
- Pagination for large lists
- Image upload for cars
- Sorting by different fields

## Learning Resources

**React Context API**:
- Official Docs: https://react.dev/learn/passing-data-deeply-with-context

**TanStack Router**:
- Official Docs: https://tanstack.com/router/latest

**JWT Authentication**:
- JWT.io: https://jwt.io/introduction
- Understanding Bearer tokens

**Axios**:
- Official Docs: https://axios-http.com/docs/intro

**TypeScript**:
- Official Handbook: https://www.typescriptlang.org/docs/handbook/

**Zod Validation**:
- Official Docs: https://zod.dev
- Schema validation and TypeScript type inference
- Form validation patterns

**Tailwind CSS**:
- Official Docs: https://tailwindcss.com/docs
- Utility-first CSS framework
- Responsive design patterns

## Security Best Practices

1. **Never store passwords in localStorage**
   - Only store tokens, never credentials

2. **Use HTTPS in production**
   - Prevents token interception

3. **Implement token refresh**
   - Long-lived refresh tokens + short-lived access tokens

4. **Validate tokens on backend**
   - Never trust client-side token checks alone

5. **Set appropriate token expiration**
   - Balance security vs user experience

6. **Clear tokens on logout**
   - Prevent unauthorized access on shared devices

7. **Use httpOnly cookies (alternative)**
   - More secure than localStorage for tokens
   - Requires different implementation

## Conclusion

This authentication system provides a solid foundation for a secure, production-ready application. The implementation follows industry best practices and uses modern React patterns. Students should understand:

- How JWT authentication works
- Client-side routing with protection
- Global state management with Context API
- HTTP interceptors for automatic token inclusion
- Proper error handling and user feedback
- TypeScript for type safety

The codebase is structured for scalability, making it easy to add new features like car management CRUD operations while maintaining the same authentication patterns.
