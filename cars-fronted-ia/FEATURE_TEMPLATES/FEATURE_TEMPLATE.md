# Feature: [FEATURE_NAME]

**Status**: Planning / In Progress / Complete  
**Created By**: [Your Name]  
**Created Date**: [YYYY-MM-DD]  
**Target Completion**: [YYYY-MM-DD]

---

## 📋 Overview

**Description**:  
[What does this feature do? 2-3 sentences describing the functionality]

**Business Need**:  
[Why is it needed? What problem does it solve?]

**User Stories**:
- As a [user], I want to [action] so that [benefit]
- As a [user], I want to [action] so that [benefit]

---

## 🎯 Requirements

### Functional Requirements
- [ ] Requirement 1 - Description
- [ ] Requirement 2 - Description
- [ ] Requirement 3 - Description

### Non-Functional Requirements
- [ ] Performance: [requirement]
- [ ] Accessibility: [requirement]
- [ ] Security: [requirement]

### UI/UX Requirements
- [ ] [Requirement]
- [ ] [Requirement]

---

## 📊 Data Model

### Types Needed (src/types/)

```typescript
// Example:
export interface ExampleItem {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}
```

**File**: `src/types/[feature].ts`

### API Endpoints Used

| Method | Endpoint | Description | Response Type |
|--------|----------|-------------|----------------|
| GET | `/api/[endpoint]` | Fetch all items | `Item[]` |
| GET | `/api/[endpoint]/:id` | Fetch single item | `Item` |
| POST | `/api/[endpoint]` | Create item | `Item` |
| PUT | `/api/[endpoint]/:id` | Update item | `Item` |
| DELETE | `/api/[endpoint]/:id` | Delete item | `{ success: boolean }` |

---

## 🔐 Validation (src/schemas/)

### Form Data Schema

```typescript
// src/schemas/[feature].schema.ts
import { z } from 'zod';

export const [featureName]Schema = z.object({
  field1: z.string().min(1, 'Field is required'),
  field2: z.string().email('Invalid email'),
  // ... other fields
});

export type [FeatureName]FormData = z.infer<typeof [featureName]Schema>;
```

**Validation Rules**:
- Field 1: Required, string, min 1 char
- Field 2: Required, valid email format
- Field 3: [Rule description]

**Error Messages**:
- [Field]: [Custom error message]
- [Field]: [Custom error message]

---

## 🛠️ Architecture

### Service Layer (src/services/)

**File**: `src/services/[feature].ts`

```typescript
// Methods to implement:
export const [featureName]Service = {
  // Get all items
  async getAll(): Promise<Item[]> { ... },
  
  // Get single item
  async getById(id: string): Promise<Item> { ... },
  
  // Create item
  async create(data: Omit<Item, 'id'>): Promise<Item> { ... },
  
  // Update item
  async update(id: string, data: Partial<Item>): Promise<Item> { ... },
  
  // Delete item
  async delete(id: string): Promise<{ success: boolean }> { ... },
};
```

### Components (src/components/)

| Component | Purpose | Props | Used In |
|-----------|---------|-------|---------|
| `[ComponentName1].tsx` | [Purpose] | `prop1`, `prop2` | [Page] |
| `[ComponentName2].tsx` | [Purpose] | `prop1`, `prop2` | [Page] |
| `[ComponentName3].tsx` | [Purpose] | `prop1`, `prop2` | [Page] |

**Example Component Structure**:
```typescript
interface [Component]Props {
  item: Item;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
  isLoading?: boolean;
}

const [Component] = ({ item, onEdit, onDelete, isLoading = false }: [Component]Props) => {
  return (
    <div className="...">
      {/* JSX */}
    </div>
  );
};

export default [Component];
```

### Pages/Routes (src/pages/ and src/routes/)

| Page/Route | File | Purpose | Protected |
|-----------|------|---------|-----------|
| `/[feature]` | `src/routes/[feature].tsx` | List view | Yes/No |
| `/[feature]/create` | `src/routes/[feature]/create.tsx` | Create form | Yes/No |
| `/[feature]/:id/edit` | `src/routes/[feature]/$id.edit.tsx` | Edit form | Yes/No |

---

## 🔄 State Management

### Global State (AuthContext)
- **Needed**: Yes / No
- **What**: [What state is global?]
- **Why**: [Why does it need to be global?]

### Local State (useState)
- `[stateName]` - Type: `Type[]` - Purpose
- `[stateName]` - Type: `Type` - Purpose
- `isLoading` - Type: `boolean` - Purpose
- `error` - Type: `string` - Purpose

### Context API Usage
- **Needed**: Yes / No
- **What**: [What context if any?]
- **Why**: [Why is context needed?]

---

## 📁 Files to Create

### New Files
- [ ] `src/types/[feature].ts` - Interfaces
- [ ] `src/schemas/[feature].schema.ts` - Validation
- [ ] `src/services/[feature].ts` - API methods
- [ ] `src/components/[Component1].tsx` - UI component
- [ ] `src/components/[Component2].tsx` - UI component
- [ ] `src/pages/[Feature].tsx` - Full page
- [ ] `src/routes/[feature].tsx` - Route definition

### Modified Files
- [ ] `src/routes/__root.tsx` - Add route
- [ ] `src/pages/Dashboard.tsx` - Add navigation/integration
- [ ] `AUTHENTICATION_IMPLEMENTATION.md` - Document feature

---

## 📝 Implementation Checklist

### Phase 1: Setup
- [ ] Feature template filled out
- [ ] Types designed and created
- [ ] Schema designed with validation

### Phase 2: Backend Integration
- [ ] Service methods created
- [ ] API endpoints verified
- [ ] Error handling implemented
- [ ] Loading states managed

### Phase 3: UI Components
- [ ] Components created with proper structure
- [ ] Props interfaces defined
- [ ] Tailwind styling applied
- [ ] Event handlers implemented

### Phase 4: Integration
- [ ] Components integrated in pages
- [ ] State management connected
- [ ] Navigation working
- [ ] Loading/error states displayed

### Phase 5: Quality Assurance
- [ ] `npm run typecheck` passes
- [ ] No `any` types
- [ ] Error handling tested
- [ ] Manual testing completed
- [ ] All checklist items verified

### Phase 6: Documentation
- [ ] JSDoc comments added
- [ ] AUTHENTICATION_IMPLEMENTATION.md updated
- [ ] Code comments added for complex logic
- [ ] Feature documented for future maintenance

---

## ✅ Acceptance Criteria

Before submission, verify ALL of these:

- [ ] **Feature Works**: All functionality operates as specified
- [ ] **TypeScript**: No errors, `npm run typecheck` passes
- [ ] **No `any` Types**: All variables have explicit types
- [ ] **Error Handling**: All errors caught and handled gracefully
- [ ] **Loading States**: All async operations show loading state
- [ ] **Form Validation**: All forms use Zod validation
- [ ] **Styling**: Tailwind CSS only, no custom CSS
- [ ] **Code Structure**: Follows PROJECT_STANDARDS.md
- [ ] **Naming Conventions**: All names follow conventions
- [ ] **No Debug Code**: No `console.log()`, `debugger`, etc.
- [ ] **Components Reusable**: Not tightly coupled
- [ ] **Service Layer**: All API calls in services
- [ ] **Documentation**: JSDoc comments on functions
- [ ] **File Organization**: Files in correct folders
- [ ] **Testing**: Manual testing completed

---

## 🧪 Testing Scenarios

### Happy Path
**Scenario**: [Normal operation]
- **Steps**: 
  1. [Step 1]
  2. [Step 2]
  3. [Step 3]
- **Expected Result**: [What should happen]

### Error Case
**Scenario**: [Error condition]
- **Steps**:
  1. [Step 1]
  2. [Step 2]
- **Expected Result**: [Error shown to user]

### Edge Case
**Scenario**: [Edge condition]
- **Steps**:
  1. [Step 1]
- **Expected Result**: [How it's handled]

---

## 📚 Dependencies

### Feature Dependencies
- **Depends on**: [Other features this needs]
  - Why: [Explanation]
  
- **Blocks**: [Other features waiting for this]
  - Why: [Explanation]

### Library Dependencies
- **New packages**: None / [List]
  - Should use existing: Zod, Tailwind, Axios, etc.

---

## 📌 Notes & Considerations

### Technical Considerations
- [Note 1]
- [Note 2]
- [Note 3]

### Potential Challenges
- [Challenge 1] - Mitigation: [How to handle]
- [Challenge 2] - Mitigation: [How to handle]

### Future Enhancements
- [Enhancement 1]
- [Enhancement 2]

---

## 🔗 Related Documentation

- See: [AUTHENTICATION_IMPLEMENTATION.md](../AUTHENTICATION_IMPLEMENTATION.md)
- See: [PROJECT_STANDARDS.md](../PROJECT_STANDARDS.md)
- See: [QUICK_START_GUIDE.md](../QUICK_START_GUIDE.md)
- API Docs: [Link if available]

---

## 👥 Review Checklist

**Code Reviewer**: [Name]  
**Review Date**: [YYYY-MM-DD]

- [ ] All acceptance criteria met
- [ ] Code follows project standards
- [ ] Tests pass and coverage adequate
- [ ] Documentation complete
- [ ] No security issues
- [ ] Ready for merge

**Comments**:
[Reviewer comments here]

---

**Template Version**: 1.0  
**Last Updated**: 2026-06-21
