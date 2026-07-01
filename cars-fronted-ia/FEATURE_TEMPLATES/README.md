# Feature Templates Directory

**Guide for creating and planning features**

This directory contains templates and examples to help you plan and document new features before building them.

---

## 📂 What's in This Directory

### 1. `FEATURE_TEMPLATE.md` ⭐ START HERE
**The blank template** - Copy this file when starting a new feature.

- Comprehensive structure covering all aspects of feature development
- Pre-written sections with clear explanations
- Checkboxes for tracking progress
- ~400 lines of guided prompts

**How to use**:
```bash
# Copy the template for your feature
cp FEATURE_TEMPLATE.md FEATURE_[YourFeatureName].md

# Open and fill it out
code FEATURE_[YourFeatureName].md

# Fill in all sections before coding starts
```

---

### 2. `EXAMPLE_CAR_CRUD.md` ✅ Reference (Complete Feature)
**Real example of a completed feature** - Read this to understand how a filled-out template looks.

**Shows**:
- How to describe feature requirements
- What types/schemas look like
- How to plan components
- What a complete checklist looks like
- Real acceptance criteria

**Learn from it**: Notice the level of detail, how sections are filled, structure of code examples.

---

### 3. `EXAMPLE_SEARCH_FILTER.md` 🟡 Reference (In Progress Feature)
**Real example of a feature in development** - Shows how to track an incomplete feature.

**Shows**:
- How to show status (In Progress vs Complete)
- How checklist items are tracked
- How to note dependencies and blockers
- Future enhancements section

**Learn from it**: Notice how you mark items as incomplete `[ ]` vs complete `[x]`.

---

## 🚀 How to Create a New Feature

### Step 1: Copy the Template
```bash
cp FEATURE_TEMPLATE.md FEATURE_MyNewFeature.md
```

### Step 2: Fill Out Planning Section (Day 1)
Fill in the **Overview**, **Requirements**, and **Data Model** sections:
- What does the feature do?
- What API endpoints needed?
- What data types required?
- What validation rules?

**Time**: 30 minutes

### Step 3: Fill Out Architecture Section (Day 1)
Plan your components and structure:
- What services needed?
- What components needed?
- What pages/routes needed?
- How will state be managed?

**Time**: 30 minutes

### Step 4: Create Files Checklist (Day 2)
List all files you need to create:
- Types
- Schemas
- Services
- Components
- Pages/Routes

**Time**: 15 minutes

### Step 5: Build Feature (Days 3+)
Follow your plan:
- Create files in order (types → schemas → services → components)
- Mark checklist items as you go
- Test each section

### Step 6: Complete Template (After Build)
- Mark all checkboxes complete
- Add reviewer notes
- Link to any documentation created
- Record actual time vs estimated

---

## 📋 Section-by-Section Guide

### Overview Section
```markdown
**Description**: One paragraph - what does it do?
**Business Need**: One paragraph - why is it needed?
**User Stories**: At least 2-3 stories from user perspective
```

### Requirements Section
- Functional: What must it do?
- Non-Functional: Performance, accessibility, security
- UI/UX: Layout, responsiveness, user experience

### Data Model Section
- Types: Show actual TypeScript interfaces you'll create
- API Endpoints: What API calls you'll make
- Validation: Zod schema showing validation rules

### Architecture Section
- Services: What methods you need to create
- Components: What UI components you'll build (table format)
- Pages/Routes: What routes and pages you'll create

### State Management Section
- Global: Will you use AuthContext or create new Context?
- Local: What useState variables you'll have?
- URL: Will you use URL params for state?

### Implementation Checklist Section
- Phase 1-6 tracking your progress
- Mark `[x]` when complete
- Leave `[ ]` for not done

### Acceptance Criteria Section
- ✅ The 15 critical items ALL code must pass
- Non-negotiable quality standards
- Things checked during code review

### Testing Scenarios Section
- Happy path: Normal successful operation
- Error case: When something fails
- Edge case: Boundary conditions

---

## ✅ Quality Checklist

**Before you start coding**, verify your template has:

- [x] Overview with business need
- [x] At least 5 functional requirements
- [x] Data types shown (TypeScript code)
- [x] API endpoints listed (table format)
- [x] Zod schema example
- [x] Services planned (method names listed)
- [x] Components identified (with props)
- [x] Routes mapped out
- [x] State management strategy decided
- [x] File checklist complete
- [x] Acceptance criteria listed
- [x] Testing scenarios described

---

## 💡 Tips for Better Planning

### Use Existing Code as Reference
```typescript
// Look at an existing service
// Look at an existing component structure
// Look at an existing route definition
// Copy the pattern
```

### Be Specific, Not Vague
```markdown
❌ "Create a form component"
✅ "Create LoginForm component with email, password inputs,
   error handling, loading state, validates with Zod,
   calls loginService.login(), redirects on success"
```

### Draw a Picture (Optional)
```
Dashboard Page
├── Header
├── FilterPanel (left sidebar)
│   ├── SearchBar
│   ├── CategoryFilter
│   └── BrandFilter
└── ResultsGrid
    ├── CarCard
    ├── CarCard
    └── CarCard
```

### Reference the Examples
When unsure how detailed to be, look at:
- `EXAMPLE_CAR_CRUD.md` - Complete feature
- `EXAMPLE_SEARCH_FILTER.md` - In-progress feature

---

## 📊 Template Statistics

| Template | Lines | Sections | Details |
|----------|-------|----------|---------|
| FEATURE_TEMPLATE.md | ~400 | 15 | Comprehensive blank |
| EXAMPLE_CAR_CRUD.md | ~500 | 15 | Complete + filled |
| EXAMPLE_SEARCH_FILTER.md | ~450 | 15 | In-progress + filled |

---

## 🔗 Integration with Project

### After Planning (Template Complete)
1. Store template in git with code
2. Reference during code review
3. Use checklist during development
4. Update as requirements change

### During Development
- Check off checklist items as you complete them
- Mark sections complete as you build
- Note any blockers or changes

### After Development
- Update acceptance criteria section
- Add reviewer notes
- Mark feature status as Complete
- Keep as documentation

---

## 🎓 Student Workflow

```
Day 1: Planning
  ↓
  Copy FEATURE_TEMPLATE.md
  Fill Overview + Requirements (30 min)
  Fill Architecture (30 min)
  Show to instructor for feedback
  
Day 2: Design
  ↓
  Refine based on feedback
  Add detailed component design
  Finalize file checklist
  
Days 3+: Development
  ↓
  Create files in order (types → schemas → services → components)
  Mark checklist items as done
  Test each section
  Update template with actual progress
  
Final: Code Review
  ↓
  Feature template reviewed
  Checklist verified complete
  Accepted or requested changes
```

---

## ❓ Common Questions

### Q: Do I need to fill every section?
**A**: Yes. Even if a section says "Not needed", explain why. This shows you thought about it.

### Q: Can I change the template structure?
**A**: No. Use the exact template so reviewers know where to look. Add optional sections at the end if needed.

### Q: What if I don't know the API endpoints yet?
**A**: Work with your instructor to clarify the backend API first. Don't code without knowing this.

### Q: Can I skip the data model section?
**A**: No. Always define your types and Zod schemas before coding. It catches design issues early.

### Q: How detailed should code examples be?
**A**: Show enough to understand the structure. Look at examples for reference.

### Q: What if requirements change during development?
**A**: Update the template! Requirements often change. Keeping the template current is how you track changes.

---

## 📚 Related Documentation

**After planning with template, read**:
- [PROJECT_STANDARDS.md](../PROJECT_STANDARDS.md) - Code structure requirements
- [QUICK_START_GUIDE.md](../QUICK_START_GUIDE.md) - Quick reference
- [CODE_REVIEW_CHECKLIST.md](../CODE_REVIEW_CHECKLIST.md) - Pre-submission validation
- [.instructions.md](../.instructions.md) - AI tool guidelines
- [.copilot-instructions.md](../.copilot-instructions.md) - Copilot tips

---

## 🚀 Getting Started Right Now

**If you're starting a new feature today**:

1. Open `FEATURE_TEMPLATE.md`
2. Save as `FEATURE_[YourFeatureName].md`
3. Fill in the Overview section (5 minutes)
4. Fill in Requirements section (10 minutes)
5. Fill in Data Model section (15 minutes)
6. Share with instructor for feedback

**That's it!** You've just done better planning than 90% of developers.

---

**Last Updated**: 2026-06-21  
**Version**: 1.0
