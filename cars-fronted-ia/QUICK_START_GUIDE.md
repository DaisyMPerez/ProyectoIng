# Quick Start Guide - Development Reference

**⚡ One-page reference for developers working on this project**

Print this or bookmark it. When in doubt, refer to PROJECT_STANDARDS.md and .instructions.md.

---

## 📁 Where Things Go (THE MOST IMPORTANT RULE)

```
src/
├── types/          ← TypeScript interfaces (car.ts, auth.ts)
├── schemas/        ← Zod validation (car.schema.ts, auth.schema.ts)
├── services/       ← API calls (cars.ts, auth.ts, api.ts)
├── components/     ← UI components (CarCard.tsx, CarsListView.tsx)
├── pages/          ← Full pages (Dashboard.tsx, Login.tsx)
├── routes/         ← TanStack Router (dashboard.tsx, login.tsx)
└── contexts/       ← Global state (AuthContext.tsx only)
```

**RULE: Every new file goes in the right folder. No exceptions.**

---

## 🏗️ Building a Feature (5-Step Process)

### Step 1: Create Types
```typescript
// src/types/car.ts
export interface Car {
  id: string;
  model: string;
  year: number;
}
```

### Step 2: Create Schema (if form)
```typescript
// src/schemas/car.schema.ts
import { z } from 'zod';

export const carSchema = z.object({
  model: z.string().min(1, 'Required'),
  year: z.number().min(1900),
});

export type CarFormData = z.infer<typeof carSchema>;
```

### Step 3: Create Service
```typescript
// src/services/cars.ts
import { apiClient } from './api';
import type { Car } from '../types/car';

export const carsService = {
  async getCars(): Promise<Car[]> {
    const { data } = await apiClient.get<Car[]>('/cars');
    return data;
  },
};
```

### Step 4: Create Component
```typescript
// src/components/CarCard.tsx
import type { Car } from '../types/car';

interface CarCardProps {
  car: Car;
}

const CarCard = ({ car }: CarCardProps) => {
  return <div className="...">Content</div>;
};

export default CarCard;
```

### Step 5: Use in Page
```typescript
// src/pages/Dashboard.tsx
import CarCard from '../components/CarCard';
import { carsService } from '../services/cars';

const Dashboard = () => {
  const [cars, setCars] = useState<Car[]>([]);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const data = await carsService.getCars();
        setCars(data);
      } catch (err: any) {
        console.error(err.message);
      }
    };
    fetchCars();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
};
```

---

## 📝 Quick Rules

| Rule | Example |
|------|---------|
| Types explicit | `const cars: Car[] = []` NOT `const cars = []` |
| Props interface | Must have for every component |
| Type imports | `import type { Car }` NOT `import { Car }` |
| Service for API | Always in `src/services/` |
| Zod for forms | All validation via Zod schema |
| Tailwind only | Classes like `px-4 py-8 bg-white` |
| No custom CSS | No `<style>` or inline `style={{}}` |
| Error handling | Try-catch with ZodError check |
| Loading states | `isLoading` state + disabled buttons |
| Component names | PascalCase (`CarCard.tsx`) |
| Service names | camelCase (`carsService.ts`) |
| Variables | camelCase (`userName`, `isLoading`) |
| Constants | UPPER_SNAKE (`API_BASE_URL`) |

---

## 🚫 Don't Do These

```typescript
// ❌ WRONG
const data: any = ...;
axios.get('/cars');
<div style={{padding: '16px'}}>
function MyComponent() {}
const [state, setState] = useState([]);

// ✅ RIGHT
const data: Car = ...;
const data = await carsService.getCars();
<div className="p-4">
const MyComponent = () => {};
const [cars, setCars] = useState<Car[]>([]);
```

---

## 🔒 Error Handling Template

```typescript
try {
  const validated = schema.parse(data);
  await service.method(validated);
} catch (err: any) {
  if (err instanceof ZodError) {
    setError(err.issues[0].message);
    return;
  }
  setError(err.message);
}
```

---

## 📦 Libraries You Can Use

✅ React 19.2.0  
✅ TypeScript 5.9.3  
✅ TanStack Router 1.170.16  
✅ Axios 1.18.0  
✅ Zod  
✅ Tailwind CSS 4.1.18  

❌ Redux  
❌ React Query  
❌ styled-components  
❌ Yup/Joi  

---

## 🎨 Common Tailwind Classes

```typescript
// Containers
"max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8"

// Buttons
"bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:bg-gray-400"

// Cards
"bg-white rounded-lg shadow p-4"

// Grid
"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

// Forms
"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"

// Errors
"bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
```

---

## ✨ Code Checklist (Before Committing)

```
[ ] npm run typecheck passes
[ ] No 'any' types
[ ] Component has props interface
[ ] Service used for API calls
[ ] Zod schema for forms
[ ] Error handling present
[ ] Loading states handled
[ ] Tailwind CSS only
[ ] Naming follows conventions
[ ] No console.log() or debug code
[ ] JSDoc comments on functions
[ ] All files in correct folders
[ ] No new dependencies added
```

---

## 🆘 Common Problems & Fixes

| Problem | Solution |
|---------|----------|
| File not found | Check it's in right folder (src/types/, src/services/, etc.) |
| Type error | Add explicit type: `const x: Type = ...` |
| API not working | Check it's in service, not component |
| Styling looks off | Use Tailwind classes, not CSS |
| Component not re-rendering | Use setState, not direct mutation |
| Error not shown | Add error state and display it |

---

## 🚀 Typical Development Flow

1. **Understand requirement** - What needs to be built?
2. **Design types** - What data structure needed? (src/types/)
3. **Design schema** - What validation rules? (src/schemas/)
4. **Build service** - What API calls needed? (src/services/)
5. **Build component** - How should UI look? (src/components/)
6. **Integrate** - Wire up in page or dashboard
7. **Test** - Manual testing in browser
8. **Validate** - Run checklist above
9. **Commit** - Push to repo

---

## 📚 When You Need More Details

| Topic | File to Read |
|-------|--------------|
| **Exact standards** | PROJECT_STANDARDS.md |
| **AI tool guidelines** | .instructions.md |
| **Copilot tips** | .copilot-instructions.md |
| **Code review** | CODE_REVIEW_CHECKLIST.md |
| **Deep auth details** | AUTHENTICATION_IMPLEMENTATION.md |

---

## 💬 Quick Examples

### Fetching Data
```typescript
const [cars, setCars] = useState<Car[]>([]);
const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
  const fetch = async () => {
    setIsLoading(true);
    try {
      const data = await carsService.getCars();
      setCars(data);
    } catch (err: any) {
      console.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };
  fetch();
}, []);
```

### Form with Validation
```typescript
const [email, setEmail] = useState('');
const [error, setError] = useState('');

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const validated = loginSchema.parse({ email });
    await authService.sendOTP(validated);
  } catch (err: any) {
    if (err instanceof ZodError) {
      setError(err.issues[0].message);
    } else {
      setError(err.message);
    }
  }
};
```

### Component with Props
```typescript
interface UserCardProps {
  name: string;
  email: string;
  onEdit?: (email: string) => void;
}

const UserCard = ({ name, email, onEdit }: UserCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <p className="text-lg font-bold">{name}</p>
      <p className="text-gray-600">{email}</p>
      {onEdit && (
        <button
          onClick={() => onEdit(email)}
          className="bg-indigo-600 text-white px-4 py-2 rounded mt-4"
        >
          Edit
        </button>
      )}
    </div>
  );
};
```

---

## ⏱️ Time-Saving Tips

- **Use existing components as templates** - Copy structure from CarCard.tsx
- **Reference schemas** - Copy auth.schema.ts pattern for new forms
- **Use service template** - Copy carsService structure
- **Search codebase** - CMD+F for similar patterns
- **Don't reinvent** - Check if component already exists

---

## 🎓 Student Success Path

1. ✅ Read this guide first
2. ✅ Look at PROJECT_STANDARDS.md for your specific task
3. ✅ Search codebase for similar feature
4. ✅ Copy pattern and adapt
5. ✅ Run `npm run typecheck`
6. ✅ Test manually in browser
7. ✅ Use CODE_REVIEW_CHECKLIST.md before submitting

---

**Print or bookmark this page. You'll reference it constantly.**

**Last Updated**: 2026-06-21  
**Questions?** Check the files listed above
