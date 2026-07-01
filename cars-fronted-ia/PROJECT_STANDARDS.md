# Project Standards & Guidelines

## 📋 Project Overview

- **Framework**: React 19.2.0 with TypeScript 5.9.3
- **Router**: TanStack Router (file-based routing)
- **State Management**: React Context API
- **Styling**: Tailwind CSS 4.1.18
- **HTTP Client**: Axios with interceptors
- **Validation**: Zod (schema-first validation)
- **Package Manager**: npm
- **Build Tool**: Vite 7.2.4
- **Bundler**: TypeScript Compiler + Vite

---

## 🗂️ Folder Structure (STRICTLY FOLLOW THIS)

```
src/
├── main.tsx                    # Application entry point
├── router.tsx                  # Router configuration
├── contexts/                   # Global state (Context API)
│   └── AuthContext.tsx         # Authentication state management
├── services/                   # API calls & external services
│   ├── api.ts                  # Axios instance with interceptors
│   ├── auth.ts                 # Auth-specific endpoints
│   └── cars.ts                 # Cars-specific endpoints
├── types/                      # TypeScript interfaces
│   ├── auth.ts                 # Auth types (User, LoginCredentials, etc.)
│   └── car.ts                  # Car types (Car, Brand, Category, etc.)
├── schemas/                    # Zod validation schemas
│   └── auth.schema.ts          # Login form validation
├── utils/                      # Utility functions
│   └── token.ts                # JWT token storage and validation
├── pages/                      # Full page components
│   ├── Login.tsx               # Login page
│   └── Dashboard.tsx           # Main dashboard page
├── routes/                     # TanStack Router files
│   ├── __root.tsx              # Root layout route
│   ├── index.tsx               # Home route (redirects)
│   ├── login.tsx               # Login route definition
│   └── dashboard.tsx           # Dashboard route definition
├── components/                 # Reusable UI components
│   ├── CarCard.tsx             # Individual car card
│   ├── CarsListView.tsx        # Cars list container
│   └── [Other components]      # Feature-specific components
├── index.css                   # Global styles (Tailwind imports)
└── assets/                     # Images, icons, static files
    └── [static files]
```

### **RULES**:
- ✅ New services → `src/services/`
- ✅ New types → `src/types/`
- ✅ New schemas → `src/schemas/`
- ✅ New pages → `src/pages/`
- ✅ New components → `src/components/`
- ✅ New routes → `src/routes/`
- ❌ Never create new root-level folders without approval
- ❌ Never put logic in components that belongs in services

---

## 🎯 Naming Conventions

### Files
| Type | Convention | Example |
|------|-----------|---------|
| Components | PascalCase | `CarCard.tsx`, `CarsListView.tsx` |
| Services | camelCase + Service | `authService.ts`, `carsService.ts` |
| Types | camelCase | `auth.ts`, `car.ts` |
| Schemas | camelCase + .schema.ts | `auth.schema.ts`, `car.schema.ts` |
| Routes | lowercase or kebab-case | `dashboard.tsx`, `__root.tsx` |
| Utils | camelCase | `token.ts`, `helpers.ts` |
| Contexts | PascalCase + Context | `AuthContext.tsx` |

### Variables & Functions
| Type | Convention | Example |
|------|-----------|---------|
| State variables | camelCase | `email`, `isLoading`, `cars` |
| State setters | `set{Name}` | `setEmail`, `setIsLoading` |
| Custom hooks | `use{Name}` | `useAuth`, `useCars` |
| Event handlers | `on{Action}` | `onClick`, `onSubmit`, `handleSubmit` |
| API methods | camelCase, verb first | `login()`, `getCars()`, `createCar()`, `updateCar()` |
| Constants | UPPER_SNAKE_CASE | `API_BASE_URL`, `TOKEN_KEY`, `MAX_RETRIES` |
| Booleans | `is{State}` or `has{State}` | `isLoading`, `hasError`, `isAuthenticated` |

---

## 📦 Libraries - DO NOT CHANGE

### Core Dependencies (Required)
```json
{
  "react": "19.2.0",
  "react-dom": "19.2.0",
  "typescript": "5.9.3",
  "@tanstack/react-router": "1.170.16",
  "@tanstack/router-devtools": "1.167.0",
  "axios": "1.18.0",
  "zod": "latest",
  "tailwindcss": "4.1.18"
}
```

### Strictly Forbidden Alternatives
- ❌ **Redux** (use React Context API)
- ❌ **React Query** (use services + Context)
- ❌ **styled-components** (use Tailwind CSS)
- ❌ **fetch API** (use axios)
- ❌ **Joi/Yup** (use Zod)
- ❌ **classnames** (Tailwind handles this)
- ❌ **React Hook Form** (use Zod + useState)

### Rule
**Add new dependencies ONLY with written approval from instructor.**

---

## 💻 Code Style Requirements

### TypeScript - ALWAYS Explicit Types

```typescript
// ✅ CORRECT - Explicit types everywhere
const [cars, setCars] = useState<Car[]>([]);
const [isLoading, setIsLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);

const handleFetch = async (): Promise<Car[]> => {
  const response = await carsService.getCars();
  return response;
};

const processData = (data: Car): string => {
  return `${data.brand.name} ${data.model}`;
};

// ❌ WRONG - Implicit types (not allowed in strict mode)
const [cars, setCars] = useState([]);
const handleFetch = async () => { ... };
const processData = (data) => { ... };

// ✅ CORRECT - Type imports for interfaces
import type { Car, User, LoginCredentials } from '../types/car';

// ❌ WRONG - Runtime import for types (wastes bundle size)
import { Car } from '../types/car';
```

### React Components - Proper Structure

```typescript
// ✅ CORRECT - Component with typed props
import type { Car } from '../types/car';
import { useAuth } from '../contexts/AuthContext';

interface CarCardProps {
  car: Car;
  onEdit?: (id: string) => void;
  isLoading?: boolean;
}

/**
 * Displays a single car in card format with optional edit button
 * @param car - Car object to display
 * @param onEdit - Callback function when edit is clicked
 * @param isLoading - Whether action is in progress (shows disabled state)
 */
const CarCard = ({ car, onEdit, isLoading = false }: CarCardProps) => {
  const { user } = useAuth();
  const canEdit = user?.id === car.user_id;

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition">
      <h2 className="text-lg font-bold text-gray-900">
        {car.brand.name} {car.model}
      </h2>
      <p className="text-sm text-gray-600 mt-1">{car.year}</p>
      
      {canEdit && onEdit && (
        <button
          onClick={() => onEdit(car.id)}
          disabled={isLoading}
          className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg
                     hover:bg-indigo-700 disabled:bg-gray-400 transition"
        >
          {isLoading ? 'Saving...' : 'Edit'}
        </button>
      )}
    </div>
  );
};

export default CarCard;

// ❌ WRONG - Untyped props
const CarCard = (props) => { ... };

// ❌ WRONG - Function declaration (use arrow functions)
function CarCard({ car }: CarCardProps) { ... }

// ❌ WRONG - No JSDoc comments for public components
const CarCard = ({ car }: CarCardProps) => { ... }
```

### API Services - Type-Safe & Error Handling

```typescript
// ✅ CORRECT - Full type safety and error handling
import { apiClient } from './api';
import type { Car } from '../types/car';

export const carsService = {
  /**
   * Fetches all cars for authenticated user
   * @returns Array of Car objects
   * @throws Error if API request fails
   */
  async getCars(): Promise<Car[]> {
    try {
      const response = await apiClient.get<Car[]>('/cars');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch cars:', error);
      throw error; // Let component handle error
    }
  },

  /**
   * Creates a new car
   * @param carData - Car data without ID (auto-generated)
   * @returns Newly created Car object
   */
  async createCar(carData: Omit<Car, 'id' | 'created_at'>): Promise<Car> {
    const response = await apiClient.post<Car>('/cars', carData);
    return response.data;
  },
};

// ❌ WRONG - No types, no error handling
export const getCars = () => {
  return axios.get('/cars').then(r => r.data);
};

// ❌ WRONG - Silent error catching
try {
  const data = await apiClient.get('/cars');
} catch (error) {
  console.log('error'); // Swallows error details
}
```

### Validation with Zod - Schema First

```typescript
// ✅ CORRECT - Schema in dedicated file (src/schemas/auth.schema.ts)
import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  password: z
    .string()
    .min(1, 'Password is required')
    .min(6, 'Password must be at least 6 characters'),
});

// Auto-generate TypeScript type from Zod schema
export type LoginFormData = z.infer<typeof loginSchema>;

// ✅ CORRECT - Use in component
import { loginSchema, type LoginFormData } from '../schemas/auth.schema';
import { ZodError } from 'zod';

const handleSubmit = async (data: unknown) => {
  try {
    const validated = loginSchema.parse(data); // Type is now LoginFormData
    await authService.login(validated);
    navigate({ to: '/dashboard' });
  } catch (err: any) {
    if (err instanceof ZodError) {
      const firstError = err.issues[0];
      setError(firstError.message); // User-friendly message from schema
      return;
    }
    // Handle other errors (API, network, etc.)
    setError(err.response?.data?.message || 'Something went wrong');
  }
};

// ❌ WRONG - Validation in component (not reusable)
const handleSubmit = (data: any) => {
  if (!data.email) setError('Email required');
  if (!data.email.includes('@')) setError('Invalid email');
  // ... duplicated validation logic
};

// ❌ WRONG - No error type checking
} catch (err) {
  setError(err.message);
}
```

### Tailwind CSS - Utilities Only

```typescript
// ✅ CORRECT - Tailwind utility classes
<div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <h1 className="text-2xl font-bold text-gray-900 mb-4">Dashboard</h1>
  <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg
                     hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300
                     disabled:bg-gray-400 disabled:cursor-not-allowed transition">
    Submit
  </button>
</div>

// ✅ CORRECT - Responsive design
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {/* Content scales responsively */}
</div>

// ✅ CORRECT - Container sizing pattern
<main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  {/* max-w-5xl = 1024px max width, centered, responsive padding */}
</main>

// ❌ WRONG - Custom CSS (use Tailwind utilities instead)
<style>
  .custom-box {
    background: white;
    border-radius: 8px;
    padding: 16px;
  }
</style>

// ❌ WRONG - Inline styles
<div style={{ backgroundColor: 'white', padding: '16px' }}>

// ❌ WRONG - Mixing Tailwind with CSS
<div className="bg-white">
  <style>
    .box { padding: 16px; }
  </style>
</div>
```

### Error Handling - Comprehensive

```typescript
// ✅ CORRECT - Specific error handling
try {
  const validatedData = schema.parse(formData);
  await apiCall(validatedData);
  setSuccess(true);
} catch (err: any) {
  // Handle validation errors
  if (err instanceof ZodError) {
    setError(err.issues[0].message);
    return;
  }
  
  // Handle API errors
  if (err.response?.status === 401) {
    // Unauthorized - redirect to login
    navigate({ to: '/login' });
    return;
  }
  
  if (err.response?.status === 400) {
    // Bad request - show API error message
    setError(err.response.data.message);
    return;
  }
  
  if (err.response?.status === 500) {
    // Server error - show generic message
    setError('Server error. Please try again later.');
    return;
  }
  
  // Network or other errors
  setError(err.message || 'Something went wrong');
}

// ❌ WRONG - Generic catch-all
} catch (err) {
  setError('Error'); // No details
}

// ❌ WRONG - Silent failures
apiCall().then(data => useData(data));
```

---

## 🔄 State Management Rules

### React Context (Use for Global State)

```typescript
// ✅ CORRECT - Use for authentication (globally needed)
const { user, token, login, logout, isLoading } = useAuth();

// ✅ CORRECT - Context structure
interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

### useState (Use for Component-Local State)

```typescript
// ✅ CORRECT - Form state (component-level)
const [email, setEmail] = useState<string>('');
const [password, setPassword] = useState<string>('');

// ✅ CORRECT - UI state (component-level)
const [isLoading, setIsLoading] = useState<boolean>(false);
const [error, setError] = useState<string | null>(null);
const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

// ✅ CORRECT - Data state (component-level)
const [cars, setCars] = useState<Car[]>([]);
```

### Decision Tree

```
Data needed by:
├─ Multiple pages/components?
│  └─ YES → Use Context API (AuthContext, ThemeContext)
│  └─ NO → Next question
├─ Only this component and its children?
│  └─ YES → Use useState + pass props
│  └─ NO → Consider Context
├─ Complex logic with many state updates?
│  └─ YES → Create custom hook with useState
│  └─ NO → Simple useState is fine
```

---

## 🔐 API Integration Pattern (FOLLOW THIS)

**Step 1: Define Types** (`src/types/car.ts`)
```typescript
export interface Car {
  id: string;
  model: string;
  year: number;
  brand: Brand;
}

export interface Brand {
  id: string;
  name: string;
}
```

**Step 2: Create Validation Schema** (`src/schemas/car.schema.ts`)
```typescript
export const carSchema = z.object({
  model: z.string().min(1),
  year: z.number().min(1900),
});

export type CarFormData = z.infer<typeof carSchema>;
```

**Step 3: Create Service** (`src/services/cars.ts`)
```typescript
export const carsService = {
  async getCars(): Promise<Car[]> {
    const response = await apiClient.get<Car[]>('/cars');
    return response.data;
  },
};
```

**Step 4: Use in Component**
```typescript
const [cars, setCars] = useState<Car[]>([]);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  carsService.getCars()
    .then(setCars)
    .catch(err => setError(err.message));
}, []);
```

### Rules
- ✅ Define types first
- ✅ Use services for all API calls (never axios directly in components)
- ✅ Handle errors in components (not in services)
- ✅ Type all API responses
- ✅ Validate form data with Zod

---

## 🎨 Component Design Pattern

Perfect component structure to follow:

```typescript
/**
 * MODULE DOCUMENTATION
 * Purpose: Display individual car in a card with edit option
 */

// 1. Imports (grouped and organized)
import type { Car } from '../types/car';
import { useAuth } from '../contexts/AuthContext';

// 2. Props interface (always required)
interface CarCardProps {
  car: Car;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  isLoading?: boolean;
}

// 3. Component (arrow function, typed)
const CarCard = ({
  car,
  onEdit,
  onDelete,
  isLoading = false,
}: CarCardProps) => {
  // 4. Hooks (useState, useContext, custom hooks)
  const { user } = useAuth();

  // 5. Derived state/computed values
  const canEdit = user?.id === car.user_id;

  // 6. Event handlers
  const handleEdit = () => {
    if (onEdit) onEdit(car.id);
  };

  // 7. JSX return
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="text-lg font-bold">{car.model}</h3>
      {canEdit && (
        <button onClick={handleEdit} disabled={isLoading}>
          Edit
        </button>
      )}
    </div>
  );
};

// 8. Export as default
export default CarCard;
```

### Checklist
- ✅ Import types at top
- ✅ Define props interface
- ✅ Use destructuring
- ✅ Set default prop values
- ✅ Use callbacks over mutations
- ✅ Handle loading/disabled states
- ✅ Include JSDoc for public components
- ✅ Export as default
- ✅ Type all props and returns

---

## 🚫 Prohibited Practices

| ❌ Don't | ✅ Do Instead | Why |
|---------|--------------|-----|
| `any` type | Explicit types | Type safety, IDE support |
| Inline styles | Tailwind utilities | Consistency, performance |
| Direct DOM queries | React refs or state | React best practices |
| Global variables | Context API | Maintainability |
| Prop drilling 3+ levels | Context API | Clean code |
| Magic numbers | Named constants | Readability |
| Comments for obvious code | Self-documenting code | Clean code |
| Mutable state directly | useState/Context | React reactivity |
| Callback chains | Async/await | Readability |
| Axios in components | Services | Separation of concerns |
| Custom CSS | Tailwind utilities | Consistency |
| `useReducer` | useState + Context | Simplicity |
| Redux | Context API | Simplicity |
| React Hook Form | Zod + useState | Fewer dependencies |

---

## 📊 Pre-Commit Checklist

Before pushing code, verify ALL of these:

- [ ] **TypeScript**: `npm run typecheck` passes with no errors
- [ ] **Types**: All variables/functions have explicit types
- [ ] **Imports**: Using `import type { }` for types only
- [ ] **Props**: Component has TypeScript interface
- [ ] **Errors**: Try-catch blocks with specific error handling
- [ ] **Loading**: Loading/disabled states handled
- [ ] **Styling**: Tailwind classes only (no custom CSS)
- [ ] **Naming**: Follows naming conventions exactly
- [ ] **Services**: All API calls in services, not components
- [ ] **Constants**: No hardcoded values
- [ ] **Validation**: Form data validated with Zod
- [ ] **Export**: Components exported as default
- [ ] **Cleanup**: No console.log or debug code
- [ ] **Comments**: Complex logic has JSDoc comments
- [ ] **Reusability**: Components can be reused
- [ ] **Dependencies**: No new packages added
- [ ] **Tests**: Manual testing completed

---

## 🎓 Development Workflow for New Features

**Follow these steps exactly:**

1. **Read Requirements**
   - What does the feature do?
   - What data do you need?
   - What API endpoints exist?

2. **Create Types** (`src/types/feature.ts`)
   - Define all interfaces matching API response
   - Match backend structure exactly

3. **Create Schema** (`src/schemas/feature.schema.ts`)
   - Zod validation schema for forms
   - Generate TypeScript type with `z.infer`

4. **Create Service** (`src/services/feature.ts`)
   - All API methods
   - Proper error handling
   - Type all responses

5. **Create Components** (`src/components/Feature.tsx`)
   - Props interface required
   - Handle loading/error states
   - Use Tailwind styling

6. **Integrate Page** (`src/pages/Dashboard.tsx`)
   - Add state management
   - Wire up callbacks
   - Handle user interactions

7. **Create Route** (`src/routes/feature.tsx`)
   - Add route definition
   - Add route protection if needed

8. **Test Thoroughly**
   - Test happy path
   - Test error cases
   - Test edge cases
   - Manual browser testing

9. **Update Documentation**
   - Add to AUTHENTICATION_IMPLEMENTATION.md
   - Include code examples
   - Document API endpoints

10. **Final Validation**
    - Run `npm run typecheck`
    - Run through pre-commit checklist
    - Code review by peers

---

## 📝 Common Patterns

### Form Submission Pattern

```typescript
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setError('');

  try {
    // 1. Validate with Zod
    const validated = featureSchema.parse({ email, password });
    
    // 2. Call API via service
    await featureService.create(validated);
    
    // 3. Show success or navigate
    navigate({ to: '/success' });
  } catch (err: any) {
    // 4. Handle validation errors
    if (err instanceof ZodError) {
      setError(err.issues[0].message);
      return;
    }
    
    // 5. Handle API errors
    setError(err.response?.data?.message || 'Error occurred');
  }
};
```

### Data Fetching Pattern

```typescript
const [data, setData] = useState<Data[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const result = await featureService.getData();
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  fetchData();
}, []);
```

### Conditional Rendering Pattern

```typescript
if (isLoading) {
  return <LoadingSpinner />;
}

if (error) {
  return <ErrorMessage error={error} onRetry={handleRetry} />;
}

if (data.length === 0) {
  return <EmptyState />;
}

return <DataGrid data={data} />;
```

---

## 🚀 Resources & References

- **React Documentation**: https://react.dev
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/handbook/
- **TanStack Router**: https://tanstack.com/router/latest
- **Axios**: https://axios-http.com/docs/intro
- **Zod**: https://zod.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **JWT.io**: https://jwt.io/introduction

---

**Last Updated**: 2026-06-21
**Version**: 1.0
**Maintainer**: Course Instructor
