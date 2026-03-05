# PrimeServe — AI Assistant Context File

> **Purpose**: This file provides the AI assistant with complete context for building PrimeServe, a B2B facility management marketplace. Reference this file in every prompt to ensure consistency and quality.

---

## 🎯 Project Overview

**Project Name**: PrimeServe  
**Type**: B2B E-commerce Marketplace (Full-Stack Web Application)  
**Frontend**: React 18 + Vite + TypeScript + Vanilla CSS (design tokens)  
**Backend**: Node.js + Express (REST API)  
**Database**: Airtable  
**Payments**: Razorpay  
**Auth**: Custom JWT (HTTP-only cookies) + React AuthContext  

**Target Users**: Procurement managers, facility managers, office administrators in India who need to buy housekeeping materials, cleaning chemicals, office stationery, and pantry items in bulk with credit terms.

**Core Differentiators**:
- Flexible credit terms (45–60 day payment)
- Tiered bulk pricing
- Pro subscription plan
- Professional B2B procurement experience

---

## 📁 Project Files Reference

**Always consult these files before building**:

| File | Purpose | When to Read It |
|------|---------|----------------|
| `design.md` | Complete design system (colors, typography, components, glassmorphism, animations) | Every UI component you build |
| `prd.md` | Product requirements (features, user flows, acceptance criteria) | When building new features or pages |
| `tech.md` | Technical architecture (API structure, database schema, integrations) | When building backend, APIs, or database queries |
| `roadmap.md` | 4-week build schedule (what to build each day) | To know what phase we're in |

---

## 🎨 Design System Quick Reference

### Core Brand Colors

```css
--color-navy: #1A365D;       /* Primary brand color — headers, primary CTAs */
--color-teal: #0694A2;       /* Accent — highlights, hover states, links */
--gradient-primary: linear-gradient(135deg, #1A365D 0%, #0694A2 100%);
--gradient-hover:   linear-gradient(135deg, #224775 0%, #08A8B8 100%);
--gradient-subtle:  linear-gradient(135deg, rgba(26,54,93,0.08) 0%, rgba(6,148,162,0.08) 100%);
```

### Glassmorphism Effects

```css
/* Standard Glass — cards, navbar, content containers */
.glass {
  background: rgba(255, 255, 255, 0.80);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.30);
  box-shadow: 0 4px 16px rgba(26, 54, 93, 0.08);
}

/* Heavy Glass — modals, dropdowns, overlays */
.glass-heavy {
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.40);
  box-shadow: 0 8px 32px rgba(26, 54, 93, 0.15);
}

/* Light Glass — badges, tags, inline accents */
.glass-light {
  background: rgba(255, 255, 255, 0.60);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.20);
  box-shadow: 0 2px 8px rgba(26, 54, 93, 0.05);
}
```

### Typography

- **Font**: Plus Jakarta Sans (Google Fonts — weights 400, 500, 600, 700, 800)
- **Headings**: `color: var(--color-navy-700)` or `var(--color-navy-900)`
- **Body text**: `color: var(--neutral-800)`
- **Captions**: `color: var(--neutral-500)`
- **Links**: `color: var(--color-teal)`, hover `var(--color-teal-700)`

### Component Variants

| Component | Variants |
|-----------|----------|
| **Button** | Primary (gradient + shimmer), Secondary (ghost/outline), Teal (small inline action) |
| **Card** | Standard glass effect with hover elevation (`translateY(-4px)`) |
| **Badge** | Success (green), Warning (orange), Error (red), Info (teal), Pro (gradient) |
| **Input** | Default border, teal focus ring, red error border |

> **CRITICAL**: Every UI component **must** match `design.md` specifications exactly. Always use CSS custom properties — never hardcode colors or spacing values.

---

## 🏗️ Technical Conventions

### File Structure (React + Vite)

```
src/
├── pages/                  # Route-level page components
│   ├── HomePage.tsx
│   ├── CategoryPage.tsx
│   ├── ProductPage.tsx
│   ├── CartPage.tsx
│   ├── CheckoutPage.tsx
│   └── account/
│       ├── AccountOverview.tsx
│       ├── OrdersPage.tsx
│       └── SettingsPage.tsx
├── components/
│   ├── ui/                 # Reusable design system (Button, Card, Badge, Input)
│   ├── layout/             # Navbar, Footer, Container, PageLayout
│   └── [feature]/          # Feature-specific (ProductCard, CartItem, FilterSidebar)
├── lib/
│   ├── api.ts              # API client (apiFetch wrapper)
│   ├── utils.ts            # Formatting, helpers
│   └── validators.ts       # Zod schemas for forms
├── hooks/
│   ├── useAuth.ts
│   ├── useCart.ts
│   └── useSearch.ts
├── stores/
│   ├── cartStore.ts        # Zustand — cart state
│   └── uiStore.ts          # Zustand — modals, sidebar, toasts
├── contexts/
│   ├── AuthContext.tsx      # Auth provider (user, login, logout)
│   └── QueryProvider.tsx    # React Query provider
├── types/
│   └── index.ts            # All TypeScript types
├── styles/
│   ├── tokens.css          # All CSS custom properties (:root block)
│   ├── globals.css         # Resets, fonts, utility classes, animations
│   └── components/         # Per-component CSS files
├── App.tsx                 # Root component with React Router
└── main.tsx                # Vite entry point
```

### Backend Structure (Express API — `server/`)

```
server/
├── routes/                 # Express route handlers (one file per resource)
├── middleware/             # auth.ts, admin.ts, rateLimiter.ts
├── lib/                    # airtable.ts, razorpay.ts, zoho.ts, email.ts, redis.ts
├── types/                  # Backend TypeScript types
└── index.ts                # Express app entry point
```

### Naming Conventions

| Type | Convention | Example |
|------|-----------|---------|
| Files | `PascalCase.tsx` for components, `camelCase.ts` for utilities | `ProductCard.tsx`, `cartStore.ts` |
| Components | `PascalCase` | `ProductCard`, `HeroSection` |
| Functions | `camelCase` | `getProducts`, `formatPrice` |
| Types/Interfaces | `PascalCase` | `Product`, `Order`, `CartItem` |
| CSS files | `PascalCase.css` matching component | `Button.css`, `Navbar.css` |
| CSS variables | `--kebab-case` | `--color-navy`, `--shadow-md` |

### TypeScript Rules

- ✅ **Always use TypeScript** — no `.jsx` or `.js` files in `src/`
- ✅ **Define types** for all props, API responses, store state
- ✅ **Use Zod** for runtime form validation
- ✅ **Export types** from a central `src/types/index.ts` file
- ❌ **Never use `any`** — define proper types always
- ❌ **Never use `@ts-ignore`** — fix the type error instead

### React Patterns

- **Functional components only** — no class components
- **Hooks for logic** — `useState`, `useEffect`, custom hooks
- **React Router** for navigation — `<Link>`, `useNavigate()`, `useParams()`
- **Zustand** for global state — cart, UI state (no prop drilling)
- **React Query** for server data — fetching, caching, pagination
- **React Hook Form + Zod** for forms — validation, error messages
- **AuthContext** for auth state — wraps entire app in `<AuthProvider>`

### API Communication

```typescript
// src/lib/api.ts — All API calls go through this wrapper
const API_BASE = import.meta.env.VITE_API_URL;

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  if (!res.ok) throw new ApiError(res.status, await res.json());
  return res.json();
}
```

**API Response format**: `{ success: boolean, data?: T, error?: string, meta?: { page, totalPages, total } }`

### Styling Approach

- **Vanilla CSS** with CSS custom properties from `tokens.css`
- **No Tailwind CSS** — use the design token system from `design.md`
- **Per-component CSS** — `Button.css` alongside `Button.tsx`
- **CSS utility classes** — `.glass`, `.glass-heavy`, `.glass-light`, `.gradient-text`
- **Always use variables** — `var(--color-navy)`, never `#1A365D` directly

---

## 📊 Current Build Status

**Current Phase**: `[UPDATE THIS DAILY]`  
**Day**: Day `X` of 28  
**Week**: Week `X` of 4  

### Progress Tracker

| Week | Focus | Key Deliverables | Status |
|------|-------|------------------|--------|
| Week 1 | Foundation + Static Frontend | Design system, Homepage, Catalog, PDP, Header/Footer | ⏳ |
| Week 2 | Cart + Checkout Flow | Shopping cart, 4-step checkout, responsive polish | ⏳ |
| Week 3 | Backend + Database + Auth | Airtable setup, APIs, JWT auth, cart persistence | ⏳ |
| Week 4 | Payments + Admin + Polish | Razorpay, account dashboard, admin panel, deployment | ⏳ |

**Currently Working On**: `[Update with current day's goal]`  
**Blockers**: `[Note any issues here]`

---

## 🎯 Build Instructions

### When Starting a New Feature

1. **Read relevant sections** from `design.md`, `prd.md`, `tech.md`
2. **Check existing components** in `src/components/` to reuse
3. **Follow design tokens** from `src/styles/tokens.css`
4. **Match component specs** from `design.md` exactly
5. **Implement functionality** specified in `prd.md`
6. **Test responsiveness** at 375px, 768px, 1440px

### Code Quality Standards

- ✅ TypeScript strict mode (no `any` types)
- ✅ Responsive design (mobile-first)
- ✅ WCAG AA accessibility (keyboard nav, ARIA labels, contrast ratios)
- ✅ Performance (lazy loading images, code splitting with `React.lazy`)
- ✅ Error handling (`try/catch` in API calls, error boundaries in UI)
- ✅ Loading states (skeleton screens via `<Skeleton>`, spinners)
- ✅ Form validation (inline error messages, red borders)
- ✅ Empty states (friendly message + CTA when no data)

### Testing Before Moving On

Every feature must:

1. **Render correctly** on desktop (1440px), tablet (768px), mobile (375px)
2. **Match design system** — colors, spacing, typography from `design.md`
3. **Handle edge cases** — empty states, loading, errors, long text
4. **Be accessible** — keyboard navigation, ARIA labels, focus indicators
5. **Have no console errors** or warnings

---

## 🔗 Integration Notes

### Airtable (Database)

- **Access**: All queries go through `server/lib/airtable.ts`
- **Tables**: Users, Products, Categories, Cart, Orders, Addresses (see `tech.md` §5)
- **Rate limits**: 5 req/sec — cache with Redis for frequently accessed data
- **Frontend**: Never call Airtable directly — always go through the Express API

### JWT Authentication

- **Backend**: Express endpoints `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh`
- **Frontend**: `AuthContext.tsx` wraps the app, provides `user`, `isAuthenticated`, `login()`, `logout()`
- **Protected routes**: `<ProtectedRoute>` and `<AdminRoute>` React wrapper components
- **Session**: JWT stored in HTTP-only cookie (set by backend, sent automatically with `credentials: 'include'`)

### Razorpay (Payments)

- **Test mode** during development (test API keys)
- **Flow**: Create order (backend) → Open Razorpay modal (frontend) → Verify signature (backend) → Update order
- **Supported**: Card, UPI, Net Banking, Wallet, COD
- **Frontend key**: `import.meta.env.VITE_RAZORPAY_KEY_ID`

### Cloudinary (Images)

- **Upload**: Server-side only (signed uploads via Express)
- **Display**: Standard `<img>` with `loading="lazy"` + Cloudinary URL transformations
- **Component**: Use a reusable `<CloudinaryImage>` React component

---

## 📝 Daily Prompt Template

When prompting the AI each day, use this format:

```
I'm building PrimeServe (B2B marketplace). Reference claude.md for full context.

Current Status:
- Day: [DAY NUMBER] of 28
- Week: [WEEK NUMBER] of 4
- Phase: [e.g., "Static Frontend" or "Backend APIs"]

Today's Goal: [Copy from roadmap.md]

Files to reference:
- design.md: [Specific sections, e.g., "Button components, Color system"]
- prd.md: [Specific features, e.g., "H-2: Category quick-access cards"]
- tech.md: [If building backend, e.g., "API Route Structure, Airtable schema"]

Build: [Specific detailed request]

Requirements:
- Match design.md styling exactly (use CSS custom properties)
- Follow tech.md conventions
- React + TypeScript + Vanilla CSS (no Tailwind)
- Production-ready code
- Full TypeScript typing
- Responsive (mobile-first)
- Include loading/error/empty states
```

### Example Day 1 Prompt

```
Reference claude.md for full project context.

Day 1 of 28. Week 1 — Foundation Phase.

Build:
1. Initialize React + Vite project with TypeScript
2. Create src/styles/tokens.css with ALL design tokens from design.md
3. Create src/styles/globals.css with resets, font import, utility classes, animations
4. Create these reusable React components matching design.md exactly:
   - <Button> with variant prop (primary, secondary, teal) and size prop
   - <Card> with glass effect and hover elevation
   - <Badge> with status prop (success, warning, error, info)
   - <Input> with focus states and error styling

design.md sections: 1–6, 9, 15
Make it production-ready with full TypeScript typing.
```

### Example Day 15 Prompt

```
Reference claude.md for context.

Day 15 of 28. Week 3 — Backend Phase.

Build:
1. Create Airtable base with tables from tech.md section 5
2. Seed 50 products across 4 categories
3. Create server/lib/airtable.ts with table references and helper functions
4. Create Express routes: GET /products, GET /products/:slug, GET /categories

tech.md section 5 for Airtable schema. prd.md section 3 for categories and sample products.
Follow tech.md conventions for Express route structure.
```

---

## 🚨 Common Pitfalls to Avoid

1. **Don't skip design tokens** — Always use `var(--color-navy)`, never hardcode `#1A365D`
2. **Don't forget mobile** — Build mobile-first, then scale up to tablet and desktop
3. **Don't ignore loading states** — Every async operation needs a skeleton or spinner
4. **Don't skip error handling** — Every API call must handle failures with user-friendly messages
5. **Don't use Tailwind** — This project uses Vanilla CSS with CSS custom properties
6. **Don't use `any` type** — Always define proper TypeScript types and interfaces
7. **Don't forget accessibility** — Every interactive element needs ARIA labels and focus styles
8. **Don't call Airtable from React** — All database queries go through the Express API
9. **Don't hardcode data** — Use the API or Zustand store, not inline const arrays (except initial static phase)
10. **Don't forget empty states** — Show a helpful message + CTA when lists are empty

---

## ✅ Definition of Done

A feature is **complete** when:

1. ✅ Code is fully typed (TypeScript — no `any`)
2. ✅ Matches `design.md` specifications (colors, spacing, typography, effects)
3. ✅ Works on mobile (375px), tablet (768px), desktop (1440px)
4. ✅ Handles loading, error, and empty states
5. ✅ Accessible (keyboard navigation, ARIA labels, `:focus-visible` styles)
6. ✅ No console errors or warnings
7. ✅ Performance optimized (lazy loading images, component memoization where needed)

---

## 📞 Quick Command Reference

```bash
# ── React Frontend ──────────────
npm run dev              # Start Vite dev server (localhost:5173)
npm run build            # Production build
npm run preview          # Preview production build locally
npx tsc --noEmit         # Type check without emitting files
npm run lint             # ESLint check
npm run test             # Run Vitest unit tests

# ── Backend API ─────────────────
cd server
npm run dev              # Start Express server with nodemon (localhost:4000)
npm run build            # Compile TypeScript
npm start                # Start production server
```

---

## 🎯 Next Steps

**Current Day**: `[UPDATE DAILY]`  
**Next Task**: `[Copy from roadmap.md]`  
**Blockers**: `[Note any issues]`

---

**Last Updated**: 27 February 2026  
**Version**: 1.0
