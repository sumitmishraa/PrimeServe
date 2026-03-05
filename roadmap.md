# PrimeServe — 4-Week Build Roadmap

> **Version**: 1.0  
> **Last Updated**: 27 February 2026  
> **Stack**: React 18 + Vite + TypeScript + Vanilla CSS + Express + Airtable + Razorpay

---

## Build Philosophy

1. **Frontend first** (Weeks 1–2) → See visual progress immediately
2. **Backend gradually** (Week 3) → Real data replaces dummy data
3. **Auth + Payments** (Weeks 3–4) → Site becomes functional
4. **Polish + Deploy** (Week 4) → Site goes live

**Build order per feature**: UI → State management → API → Database

---

## WEEK 1: Foundation + Static Frontend (Days 1–7)

### Day 1–2: Project Setup & Design System

**What to build:**

- [ ] Initialize React + Vite project with TypeScript (`npm create vite@latest`)
- [ ] Create `src/styles/tokens.css` with ALL CSS custom properties from `design.md` §15
- [ ] Create `src/styles/globals.css` with resets, font import (Plus Jakarta Sans), utility classes (`.glass`, `.gradient-text`), keyframe animations
- [ ] Configure `index.html` with Google Fonts link and meta tags
- [ ] Set up React Router in `App.tsx` with basic route structure
- [ ] Create reusable component library:
  - [ ] `<Button>` — primary (gradient + shimmer), secondary (ghost), teal (inline action), with `size` prop
  - [ ] `<Card>` — glass effect, hover elevation, `border-radius: var(--radius-lg)`
  - [ ] `<Badge>` — success, warning, error, info, pro variants
  - [ ] `<Input>` — teal focus ring, error state, label + helper text
  - [ ] `<Skeleton>` — text, image, button loading shapes
  - [ ] `<Spinner>` — teal animated spinner
  - [ ] `<Container>` — max-width wrapper with responsive padding

**Files to reference**: `design.md` §1–6, 9, 12, 15  
**Deliverable**: A component library that matches `design.md` perfectly

---

### Day 3–4: Homepage (Static)

**What to build:**

- [ ] **Hero Section**
  - Gradient background (`--gradient-primary`)
  - Display headline with gradient text
  - Sub-headline in white
  - 2 CTAs: "Browse Products" (primary), "Get Pro Plan" (secondary)
  - 3 trust badges: "45-Day Credit", "24/7 Support", "Bulk Discounts" (glass-light)
- [ ] **Category Cards Section**
  - 4 cards: Housekeeping, Cleaning Chemicals, Stationery, Pantry
  - Each: image, title, item count, "Explore →" link
  - Grid: 4 columns desktop, 2 tablet, 1 mobile
- [ ] **Benefits Section**
  - 4 benefit cards with icons (lucide-react)
  - "Flexible Payment", "Bulk Discounts", "Fast Delivery", "Dedicated Account Manager"
  - Glass card styling
- [ ] **Featured Products Carousel** (dummy data)
  - 8 product cards in horizontal scroll (embla-carousel-react)
  - Product card: image, name, price, bulk indicator, "Add to Cart" teal button

**Files to reference**: `prd.md` §4.1 (H-1 to H-6), `design.md` §9–10  
**Deliverable**: Fully designed homepage (static — no backend calls yet)

---

### Day 5–6: Navigation Header & Footer (Static)

**What to build:**

- [ ] **`<Navbar>` Component**
  - Logo (left)
  - Search bar (center) — non-functional placeholder
  - Nav links: "Categories", "Pro Plan", "About", "Contact"
  - "Sign In" button + Cart icon with badge count (right)
  - Sticky on scroll with glass effect (`position: sticky`)
  - Mobile: hamburger → off-canvas drawer (glass-heavy)
- [ ] **`<Footer>` Component**
  - 4 columns: Company, Products, Support, Newsletter
  - Social media icons (lucide-react)
  - Copyright text
  - Navy gradient background (`--color-navy-900`)
  - Newsletter email input with teal CTA
- [ ] **`<PageLayout>` Component**
  - Wraps `<Navbar>`, `<Outlet>` (React Router), `<Footer>`
  - Apply to all routes in `App.tsx`

**Files to reference**: `design.md` §10.1–10.2, `prd.md` §4.1 (H-7)  
**Deliverable**: Header + footer visible on every page

---

### Day 7: Product Catalog Page (Static)

**What to build:**

- [ ] **Filter Sidebar (`<FilterSidebar>`)**
  - Category checkboxes
  - Brand checkboxes
  - Price range slider
  - "Clear All" button
  - Desktop: sticky at sidebar, Mobile: bottom drawer
- [ ] **Product Grid**
  - 24 product cards (dummy data array)
  - Grid: 4 columns desktop, 3 tablet, 2 mobile
  - `<ProductCard>`: image (hover zoom), name, SKU, price, bulk indicator, stock badge, quick-add button, favorite heart
- [ ] **Sort Dropdown**
  - Options: Relevance, Price Low→High, Price High→Low, Best Selling
- [ ] **Pagination**
  - Page numbers + "Showing 1–24 of 320 products"
- [ ] **Breadcrumb** — Home > Category > Sub-category
- [ ] **Active Filter Chips** — removable pills above results

**Files to reference**: `prd.md` §4.2 (C-1 to C-8), `design.md` §10.3  
**Deliverable**: Beautiful product catalog page with filters (static data)

---

## WEEK 2: Product Details + Shopping Cart (Days 8–14)

### Day 8–9: Product Detail Page (Static)

**What to build:**

- [ ] **Image Gallery**
  - Large main image with `aspect-ratio: 1/1`
  - 5 thumbnail images below
  - Click thumbnail → change main image
  - Hover zoom on main image
- [ ] **Product Info Panel**
  - Product name (H1), SKU, star rating (static), stock badge
  - Quantity selector (−/+ buttons, input field)
  - "Add to Cart" (primary button, large)
  - "Add to Favorites" heart icon (glass-light circle)
- [ ] **Tiered Pricing Table**
  - 3 tiers: 1–49 @ ₹100 / 50–99 @ ₹90 / 100+ @ ₹80
  - Highlight current tier based on quantity
- [ ] **Product Tabs**
  - Overview, Technical Specs (table), Shipping & Returns, Reviews (5 dummy)
  - Tab switching with teal active indicator
- [ ] **Cross-Sell Sections**
  - "Frequently Bought Together" (3 products)
  - "You May Also Like" (4 products in horizontal scroll)

**Files to reference**: `prd.md` §4.3 (P-1 to P-9), `design.md` §9.2  
**Deliverable**: Complete PDP with all info sections

---

### Day 10–11: Shopping Cart (Frontend + State)

**What to build:**

- [ ] **Zustand Cart Store** (`src/stores/cartStore.ts`)
  - State: `items`, `addItem()`, `removeItem()`, `updateQuantity()`, `clearCart()`
  - Computed: subtotal, bulkDiscount, gst (18%), shipping, total
  - Persist to `localStorage` (for pre-auth state)
- [ ] **Cart Page** (`src/pages/CartPage.tsx`)
  - Table: Product image + name, SKU, unit price, quantity (±), subtotal, remove ✕
  - Real-time price recalculation on quantity change
  - Empty cart state with "Browse Products" CTA
- [ ] **Cart Summary Sidebar**
  - Subtotal, bulk discount, estimated GST, shipping (free > ₹5,000), total
  - Expected delivery date range
  - "Proceed to Checkout" primary button
- [ ] **Cart Icon in Navbar**
  - Badge showing item count from Zustand store
  - Links to `/cart`

**Files to reference**: `prd.md` §4.4 (CT-1 to CT-8), `tech.md` §2  
**Deliverable**: Fully functional cart with real-time calculations

---

### Day 12–13: Checkout Flow (Multi-Step, Frontend Only)

**What to build:**

- [ ] **Checkout Progress Indicator** — 4 steps with active/completed/upcoming styles
- [ ] **Step 1: Shipping Address**
  - Form: Company name, Contact person, Email, Phone, Address, City, State, Pincode, GST
  - React Hook Form + Zod validation
  - "Save for future" checkbox
- [ ] **Step 2: Delivery Method**
  - 3 radio cards: Standard (free > ₹5K), Express (₹250), Same-day (₹500)
- [ ] **Step 3: Payment Method**
  - Radio options: Card, UPI, Net Banking, Wallet, Credit Terms, COD
  - Credit terms shows available limit (placeholder)
- [ ] **Step 4: Review & Place Order**
  - Full summary with "Edit" links per section
  - Order items list, price breakdown
  - T&C checkbox
  - "Place Order" primary button
- [ ] **Order Summary Sidebar** — persistent across all steps

**Files to reference**: `prd.md` §4.5 (CK-1 to CK-7), `design.md` §10.3  
**Deliverable**: Complete 4-step checkout (no backend yet)

---

### Day 14: Responsive Design Check

**What to build:**

- [ ] Test ALL pages at 375px (mobile), 768px (tablet), 1440px (desktop)
- [ ] Fix any layout issues, overflow, text wrapping
- [ ] Verify hamburger menu works on mobile
- [ ] Test all forms and interactive elements on touch
- [ ] Add `prefers-reduced-motion` support
- [ ] Run through keyboard navigation on all interactive elements

**Deliverable**: Fully responsive site across all breakpoints

---

## WEEK 3: Backend + Database + Authentication (Days 15–21)

### Day 15–16: Airtable Database Setup

**What to build:**

- [ ] Create Airtable Base with tables (see `tech.md` §5):
  - Users, Products, Categories, Brands, Bulk Pricing Tiers
  - Cart, Cart Items, Orders, Order Items
  - Addresses, Favorites, Reviews
- [ ] Seed 50 products across 4 categories, 10 brands, pricing tiers
- [ ] **Initialize Express backend** (`server/`)
  - `npm init`, install Express + TypeScript + cors + dotenv
  - Create `server/index.ts` with Express app, CORS config, JSON parsing
- [ ] Create `server/lib/airtable.ts`
  - Table references, helper functions: `getProducts()`, `getProductBySlug()`, `getCategories()`

**Files to reference**: `tech.md` §5, `prd.md` §3  
**Deliverable**: Airtable DB with 50 products + Express server connected

---

### Day 17–18: API Routes (Read Operations)

**What to build:**

- [ ] **Products routes** (`server/routes/products.ts`)
  - `GET /api/products` — list with filters, sort, pagination
  - `GET /api/products/:slug` — single product detail
- [ ] **Categories routes** (`server/routes/categories.ts`)
  - `GET /api/categories` — all categories
  - `GET /api/categories/:slug/products` — products by category
- [ ] **Search route** (`server/routes/search.ts`)
  - `GET /api/search?q=mop` — search by name/description
- [ ] **Update React frontend to use real API**
  - Replace dummy data with React Query hooks calling `apiFetch()`
  - Homepage: real featured products
  - Catalog: real product grid with working filters
  - PDP: real product data
  - Add `<Skeleton>` loading states during fetch

**Files to reference**: `tech.md` §3, `tech.md` §5  
**Deliverable**: All pages show real data from Airtable

---

### Day 19–20: Authentication (JWT)

**What to build:**

- [ ] **Backend auth routes** (`server/routes/auth.ts`)
  - `POST /auth/register` — hash password (bcrypt), create user, issue JWT cookie
  - `POST /auth/login` — verify credentials, issue JWT cookie
  - `POST /auth/logout` — clear cookie
  - `POST /auth/refresh` — refresh token rotation
  - `GET /auth/me` — return current user from JWT
- [ ] **Auth middleware** (`server/middleware/auth.ts`)
  - Verify JWT from cookie, attach user to `req.user`
- [ ] **React AuthContext** (`src/contexts/AuthContext.tsx`)
  - Provides: `user`, `isAuthenticated`, `login()`, `logout()`, `register()`
  - Calls `GET /auth/me` on mount via React Query
- [ ] **Sign Up modal / page**
  - Form: Name, Email, Password, Confirm Password, Phone
  - React Hook Form + Zod validation
  - Auto-login after signup, redirect to `/account`
- [ ] **Sign In modal / page**
  - Form: Email, Password
  - "Sign in with Google" button (optional)
  - Redirect to previous page after login
- [ ] **`<ProtectedRoute>` component** — redirects to login if not authenticated
- [ ] **Navbar updates** — "Sign In" when logged out, avatar dropdown when logged in

**Files to reference**: `tech.md` §4  
**Deliverable**: Complete registration + login system with JWT

---

### Day 21: Cart Backend + API

**What to build:**

- [ ] **Cart routes** (`server/routes/cart.ts`)
  - `GET /api/cart` — get user's cart from Airtable
  - `POST /api/cart` — add item
  - `PATCH /api/cart/items/:id` — update quantity
  - `DELETE /api/cart/items/:id` — remove item
- [ ] **Connect Zustand store to API**
  - On add/update/remove → call API (optimistic updates via React Query)
  - On login → sync localStorage cart with database cart
  - On logout → keep local cart in localStorage

**Files to reference**: `tech.md` §3, `prd.md` §4.4  
**Deliverable**: Persistent cart across sessions and devices

---

## WEEK 4: Checkout + Payments + Polish (Days 22–28)

### Day 22–23: Order & Address APIs

**What to build:**

- [ ] **Orders routes** (`server/routes/orders.ts`)
  - `POST /api/orders` — validate stock, calculate prices, create order + order items, clear cart
  - `GET /api/orders` — user's order history
  - `GET /api/orders/:id` — single order detail
- [ ] **Address routes** (`server/routes/user.ts`)
  - CRUD for `/api/user/addresses`
- [ ] **Connect Checkout to backend**
  - Step 1: Load/save addresses from API
  - Step 4: Submit order, redirect to `/order-success/:orderId`

**Files to reference**: `tech.md` §3, `prd.md` §4.5  
**Deliverable**: Functional order creation system

---

### Day 24–25: Payment Integration (Razorpay)

**What to build:**

- [ ] **Razorpay setup** — test mode account + API keys
- [ ] **Checkout routes** (`server/routes/checkout.ts`)
  - `POST /api/checkout/create-session` — create Razorpay order
  - `POST /api/checkout/verify-payment` — verify HMAC signature, update order status
- [ ] **Payment UI in checkout**
  - On Card/UPI/Net Banking: open Razorpay modal
  - Handle success → verify → mark order paid
  - Handle failure → show error, allow retry
- [ ] **Order Success Page**
  - Order number, payment status, estimated delivery
  - "Download Invoice", "Track Order", "Continue Shopping" CTAs

**Files to reference**: `tech.md` §6  
**Deliverable**: Complete Razorpay payment flow

---

### Day 26: User Account Dashboard

**What to build:**

- [ ] **Account layout** — sidebar nav (Overview, Orders, Addresses, Settings) + main content
- [ ] **Overview** (`/account`) — stats cards, recent orders, quick reorder
- [ ] **Orders** (`/account/orders`) — table with status filter, "Reorder" button
- [ ] **Order Detail** (`/account/orders/:id`) — full order info + invoice download
- [ ] **Addresses** (`/account/addresses`) — CRUD with default toggle
- [ ] **Settings** (`/account/settings`) — profile form, password change

**Files to reference**: `prd.md` §4.6 (A-1 to A-9)  
**Deliverable**: Complete user account dashboard

---

### Day 27: Admin Panel (Basic)

**What to build:**

- [ ] **`<AdminRoute>` guard** — check admin role
- [ ] **Admin layout** (`/admin`) — sidebar: Dashboard, Products, Orders, Users
- [ ] **Products** (`/admin/products`) — table with search, add/edit/delete
- [ ] **Add Product form** — name, SKU, description, category, brand, price, stock, images, pricing tiers
- [ ] **Orders** (`/admin/orders`) — table with status filter, update status dropdown

**Files to reference**: `prd.md` §7 (AD-1 to AD-4)  
**Deliverable**: Basic admin panel for products and orders

---

### Day 28: Final Polish + Testing

**What to build:**

- [ ] **Error handling** — loading states on buttons, toast notifications (sonner), 404 page, error boundaries
- [ ] **Performance** — skeleton screens, `loading="lazy"` on images, React.lazy for route-level code split
- [ ] **SEO** — `react-helmet-async` for page titles + meta, JSON-LD for products, robots.txt, sitemap
- [ ] **Test critical flows**:
  - Browse → Cart → Checkout → Payment → Success
  - Register → Login → Profile edit → Password change
  - Admin: add product → shows on frontend
  - Mobile: full flow on 375px
- [ ] **Documentation** — README.md with setup instructions, env vars

**Deliverable**: Production-ready application

---

### Day 29–30: Deployment + Launch

**What to build:**

- [ ] **Deploy React frontend** — Vercel / Netlify / Cloudflare Pages (static SPA)
- [ ] **Deploy Express API** — Railway / Render / VPS
- [ ] **Environment variables** — set all `VITE_*` (frontend) and server env vars
- [ ] **Custom domain** — DNS config + SSL
- [ ] **Launch checklist**:
  - ✅ All pages load correctly
  - ✅ Razorpay payments working (production keys)
  - ✅ Emails sending (SendGrid)
  - ✅ Mobile responsive
  - ✅ Google Analytics connected
  - ✅ Sentry error monitoring active

**Deliverable**: Live, deployed application 🚀

---

## 📊 Progress Tracking

| Week | Focus | Key Pages | Backend | Status |
|------|-------|-----------|---------|--------|
| 1 | Foundation + Static Frontend | Home, Catalog, PDP, Header, Footer | None | ⏳ |
| 2 | Cart + Checkout | Cart, Checkout (4 steps), Responsive | None | ⏳ |
| 3 | Backend + Auth | — | Airtable, APIs, JWT Auth, Cart API | ⏳ |
| 4 | Payments + Polish | Account, Admin, Order Success | Razorpay, Orders, Addresses | ⏳ |
