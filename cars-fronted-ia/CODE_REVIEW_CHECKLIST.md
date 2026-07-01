# Code Review Checklist

**Use this checklist to validate all code before committing or submitting.**

Complete ALL checks before your code is considered ready.

---

## 🔍 Phase 1: TypeScript & Types (CRITICAL)

- [ ] **No `any` types**: Run `npm run typecheck` and fix all `any` occurrences
- [ ] **Explicit types on variables**: All `const`, `let`, `function` parameters have types
- [ ] **Type imports**: Using `import type { }` for all type-only imports
- [ ] **Function returns**: All functions have return type annotations
- [ ] **Props interface**: Every component has `interface {Name}Props`
- [ ] **API responses typed**: `await apiClient.get<Type>(...)`
- [ ] **useState typed**: `useState<Type>(initialValue)`
- [ ] **No implicit `any`**: TypeScript strict mode passes

**Command to verify:**
```bash
npm run typecheck
```

**Expected**: Zero errors, all types explicit

---

## 🗂️ Phase 2: File Organization (STRUCTURE)

### File Location Checks
- [ ] **New types**: In `src/types/` (not scattered)
- [ ] **New schemas**: In `src/schemas/` with `.schema.ts` suffix
- [ ] **New services**: In `src/services/` (not in components)
- [ ] **New components**: In `src/components/` (not in pages)
- [ ] **New pages**: In `src/pages/` (full-page components)
- [ ] **New routes**: In `src/routes/` (route definitions)
- [ ] **No new root folders**: All code in existing folder structure
- [ ] **No API logic in components**: Only in services

### Naming Convention Checks
- [ ] **Component files**: PascalCase (e.g., `CarCard.tsx`)
- [ ] **Service files**: camelCase (e.g., `carsService.ts`)
- [ ] **Type files**: camelCase (e.g., `car.ts`)
- [ ] **Schema files**: camelCase + `.schema.ts` (e.g., `car.schema.ts`)
- [ ] **Variables**: camelCase (e.g., `email`, `isLoading`)
- [ ] **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- [ ] **Functions**: camelCase (e.g., `handleSubmit`, `formatDate`)
- [ ] **Booleans**: `is{State}` or `has{State}` (e.g., `isLoading`)

---

## 💻 Phase 3: Code Quality (FUNCTIONALITY)

### Component Structure
- [ ] **Props interface defined**: `interface {Component}Props { ... }`
- [ ] **Arrow function**: Using `const Component = () => {}`
- [ ] **Default props set**: `isLoading = false` or similar
- [ ] **JSDoc comment**: Every component has purpose comment
- [ ] **Event handlers prefixed**: `onClick`, `onSubmit`, not `handleClick`
- [ ] **Handlers defined**: `handleSubmit = () => {}`, not inline
- [ ] **Export default**: `export default Component;` at end
- [ ] **No prop drilling**: Props don't pass through 3+ levels

### State Management
- [ ] **useState typed**: `useState<Type>(initialValue)`
- [ ] **useState for component state**: Form inputs, UI visibility
- [ ] **Context for global state**: Auth, theme (not local data)
- [ ] **Custom hooks for logic**: If complex state operations
- [ ] **No direct mutations**: Always using setState
- [ ] **State names clear**: `email`, `isLoading`, not `state1`

### Error Handling
- [ ] **Try-catch blocks**: Around all async operations
- [ ] **ZodError check**: `if (err instanceof ZodError) { ... }`
- [ ] **Specific error types**: Checking 401, 400, etc.
- [ ] **User-friendly messages**: Not raw error dumps
- [ ] **Error state set**: `setError(message)`
- [ ] **Error displayed**: UI shows error message
- [ ] **No silent catches**: All errors logged or shown

### API/Services
- [ ] **Services used**: No axios calls in components
- [ ] **Typed responses**: `Promise<Type>`
- [ ] **Error handling**: Try-catch in service methods
- [ ] **JSDoc comments**: Every public method documented
- [ ] **Consistent naming**: `get`, `create`, `update`, `delete`
- [ ] **Single responsibility**: Each method does one thing
- [ ] **Proper return**: Returns data, not axios response

### Validation with Zod
- [ ] **Schema file exists**: `src/schemas/{feature}.schema.ts`
- [ ] **Schema exports**: Both schema and inferred type
- [ ] **Used in component**: `schema.parse(data)`
- [ ] **Error messages**: Custom messages for each field
- [ ] **ZodError handled**: Showing first error to user
- [ ] **Optional fields**: Using `.optional()` correctly
- [ ] **No manual validation**: All validation via Zod

---

## 🎨 Phase 4: Styling (TAILWIND ONLY)

### CSS Rules
- [ ] **Tailwind classes only**: No custom CSS
- [ ] **No inline styles**: No `style={{ ... }}`
- [ ] **No CSS files**: No `.css` files created (except index.css)
- [ ] **No styled-components**: Not using any CSS-in-JS
- [ ] **No `className` strings**: Use direct Tailwind classes

### Responsive Design
- [ ] **Mobile-first**: Base styles for mobile
- [ ] **Breakpoints used**: `md:`, `lg:`, `xl:` prefixes
- [ ] **Grid responsive**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- [ ] **Padding responsive**: `px-4 sm:px-6 lg:px-8`
- [ ] **Text sizes responsive**: Adjust for different screens

### Common Patterns
- [ ] **Containers**: Using `max-w-5xl mx-auto`
- [ ] **Buttons**: Consistent styling with hover/disabled states
- [ ] **Forms**: Proper focus states and borders
- [ ] **Colors**: Using project color scheme (indigo, gray)
- [ ] **Spacing**: Consistent padding and margins

---

## 📋 Phase 5: Functionality & Logic (BEHAVIOR)

### Loading States
- [ ] **isLoading state**: Tracked during async operations
- [ ] **Buttons disabled**: When `isLoading` is true
- [ ] **Loading indicator**: Shown to user during load
- [ ] **Text updated**: "Saving..." vs "Save"
- [ ] **State cleared**: `finally` block sets loading to false

### Error States
- [ ] **Error message displayed**: Clear user communication
- [ ] **Error state reset**: Between requests
- [ ] **Retry option**: If needed for UX
- [ ] **No errors hidden**: All errors shown to user
- [ ] **Specific messages**: "Invalid email" not just "Error"

### Success States
- [ ] **Success feedback**: Navigate or show message
- [ ] **Form cleared**: After successful submission
- [ ] **Data updated**: List refreshes or new item shows
- [ ] **Navigation**: User sent to next logical page
- [ ] **No data loss**: All changes persisted

---

## 🔗 Phase 6: API Integration (COMMUNICATION)

### Request/Response
- [ ] **Correct endpoint**: Using right API path
- [ ] **Request method**: GET/POST/PUT/DELETE correct
- [ ] **Headers included**: Token added automatically
- [ ] **Response typed**: `<ResponseType>` generic
- [ ] **Status codes checked**: Different handling for 401, 400, 500

### Data Flow
- [ ] **Data fetched**: On component mount with useEffect
- [ ] **Dependency array**: `useEffect(..., [])` for single fetch
- [ ] **Data stored**: In state or context
- [ ] **Data displayed**: Rendered in UI
- [ ] **Updates reflected**: Changed data shows in UI

### Error Recovery
- [ ] **Retry button**: User can retry failed operation
- [ ] **Token refresh**: 401 errors handled
- [ ] **Network errors**: Handled gracefully
- [ ] **Timeout handling**: Long requests don't freeze
- [ ] **Fallback data**: UI doesn't break on errors

---

## ✨ Phase 7: User Experience (UX)

### Responsiveness
- [ ] **Loads on mobile**: Works on small screens
- [ ] **Touch-friendly buttons**: At least 44px tall
- [ ] **Readable text**: Font sizes sufficient
- [ ] **No horizontal scroll**: Content fits screen
- [ ] **Images optimized**: Not too large

### Accessibility
- [ ] **Semantic HTML**: Using correct tags
- [ ] **Form labels**: Every input has label
- [ ] **Color contrast**: Text readable on background
- [ ] **Keyboard navigation**: Tab through form works
- [ ] **Error messages**: Associated with inputs

### Feedback
- [ ] **Loading shown**: Spinner or skeleton
- [ ] **Errors clear**: Easy to understand
- [ ] **Success confirmed**: User knows action worked
- [ ] **State changes visible**: UI updates immediately
- [ ] **No silent failures**: All outcomes communicated

---

## 🚫 Phase 8: Code Cleanliness (POLISH)

### Code Quality
- [ ] **No `console.log()`**: Debug code removed
- [ ] **No commented code**: Delete, don't leave commented
- [ ] **No `debugger;`**: All debug statements removed
- [ ] **No `TODO` comments**: Issues fixed or tracked
- [ ] **No `any` type**: All types explicit

### Imports/Exports
- [ ] **Imports organized**: Groups (React, types, custom)
- [ ] **Unused imports removed**: Clean import list
- [ ] **Exports default**: Components as default export
- [ ] **No circular imports**: No A imports B imports A
- [ ] **Relative paths correct**: `../` used properly

### Code Style
- [ ] **Consistent indentation**: 2 spaces (Prettier default)
- [ ] **No trailing spaces**: Clean file ends
- [ ] **Semicolons consistent**: Using TypeScript convention
- [ ] **Quotes consistent**: Single quotes for strings
- [ ] **Operator spacing**: `const x = 5;` not `const x=5;`

---

## 📚 Phase 9: Documentation (KNOWLEDGE)

### Comments
- [ ] **JSDoc for components**: `/** Description */`
- [ ] **JSDoc for functions**: Params and return documented
- [ ] **Complex logic explained**: Comments clarify intent
- [ ] **No obvious comments**: "Set email" comment not needed
- [ ] **Updated docs**: AUTHENTICATION_IMPLEMENTATION.md updated

### README
- [ ] **Feature documented**: If new feature added
- [ ] **API endpoints listed**: What endpoints used
- [ ] **Usage example**: How to use new component
- [ ] **Student-friendly tone**: Clear for learners

---

## ✅ Phase 10: Final Validation (VERIFICATION)

### Build & Compile
```bash
npm run typecheck    # ← Must pass with no errors
```

### Test Scenarios
- [ ] **Happy path**: Normal flow works
- [ ] **Error case**: Error handling works
- [ ] **Loading state**: Shows during operation
- [ ] **Empty state**: Works with no data
- [ ] **Manual testing**: Tested in browser

### Git & Submission
- [ ] **No uncommitted changes**: All work saved
- [ ] **Commit message clear**: Describes what changed
- [ ] **No large files**: No images or node_modules
- [ ] **Branch clean**: Following Git best practices
- [ ] **Ready to push**: All checks passed

---

## 🎓 Quick Reference Checklist

**Minimum required before code review:**

```
✓ npm run typecheck passes
✓ All types explicit (no any)
✓ Component has props interface
✓ Service used for API
✓ Zod validation for forms
✓ Error handling present
✓ Loading states handled
✓ Tailwind CSS only
✓ Naming conventions followed
✓ No console.log/debug code
✓ All files in right folders
✓ JSDoc comments added
```

---

## 📊 Self-Review Template

**Before submitting code, copy and answer:**

```markdown
## Code Review Self-Check

Feature: [Feature Name]

### Checklist
- [ ] TypeScript strict mode passes
- [ ] All types explicit
- [ ] Component structure correct
- [ ] Error handling implemented
- [ ] Tailwind styling only
- [ ] Loading/error states handled
- [ ] API calls in services
- [ ] Zod validation for forms
- [ ] File structure follows pattern
- [ ] Naming conventions followed

### What I Changed
- [List of changes]

### Potential Issues
- [Any concerns or edge cases]

### Testing Done
- [Scenarios tested]

Submitted by: [Your Name]
Date: [Date]
```

---

## 🆘 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| `any` type error | Add explicit type: `const x: Type = ...` |
| Component props not typed | Create `interface ComponentProps` |
| API called in component | Move to service in `src/services/` |
| Custom CSS used | Replace with Tailwind utilities |
| No error handling | Add try-catch, check ZodError |
| Loading state missing | Add `isLoading` state and condition |
| Validation in component | Create schema in `src/schemas/` |
| File in wrong folder | Move to correct location |
| Naming inconsistent | Follow convention exactly |
| Unused import | Delete import line |

---

**Last Updated**: 2026-06-21  
**Use This For Every Commit**
