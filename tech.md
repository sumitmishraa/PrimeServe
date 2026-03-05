# PrimeServe — Technical Specification

> **Version**: 1.0 | **Updated**: 25 February 2026

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                   CLIENT (Browser / SPA)                │
│  React 18 · Vite · TypeScript · React Router            │
│  Vanilla CSS (design tokens) · Zustand · React Query    │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTPS (REST API)
┌──────────────────────────▼──────────────────────────────┐
│                   BACKEND API SERVER                    │
│  Express / Node.js · JWT Auth · Rate Limiting           │
│  Zod Validation · REST Endpoints                        │
├───────────┬───────────┬───────────┬───────────┬─────────┤
│  Airtable │   Redis   │Cloudinary │  Razorpay │  Zoho   │
│  (Data)   │  (Cache)  │ (Images)  │(Payments) │(Invoice)│
└───────────┴───────────┴───────────┴───────────┴─────────┘
```

**Pattern**: Decoupled architecture — **React SPA** (Vite) for frontend + **Node.js/Express API** for backend. Frontend and backend are separate deployable units.  
**Why**: Clear separation of concerns, React-focused frontend development, independent scaling, and flexibility to swap or upgrade backend independently.

---

## 2. Frontend Stack (React + Vite)

### Core

| Tool | Version | Purpose |
|------|---------|---------|
| **React** | 18+ | UI library — all pages and components are React functional components |
| **Vite** | 5+ | Build tool — fast HMR, optimized production bundles |
| **TypeScript** | 5+ | Type safety across the entire frontend |
| **React Router** | 6+ | Client-side routing (SPA navigation) |
| **Vanilla CSS** | — | Custom design system via CSS custom properties (see `design.md`) |

### State & Data

| Tool | Purpose |
|------|---------|
| **Zustand** | Client state (cart, UI, auth session) |
| **TanStack Query (React Query)** | Server state caching, pagination, optimistic updates |
| **React Hook Form** | Form state management |
| **Zod** | Schema validation (shared with backend API) |

### Key Libraries

| Library | Purpose |
|---------|---------|
| `react-helmet-async` | Dynamic `<title>`, meta tags per route (SEO) |
| `embla-carousel-react` | Product carousels |
| `react-hot-toast` / `sonner` | Toast notifications |
| `lucide-react` | Icon set |
| `recharts` | Dashboard charts (account analytics) |
| `react-dropzone` | File uploads (credit application docs) |
| `clsx` | Conditional CSS class merging |

### Rendering Strategy

All pages are **client-side rendered (CSR)** as a React SPA. React Router handles route transitions without full page reloads.

| Page Type | Route Pattern | Notes |
|-----------|---------------|-------|
| Home page | `/` | Hero, categories, featured products |
| Category pages | `/category/:slug` | Product grid with sidebar filters |
| Product pages | `/product/:slug` | PDP with gallery, pricing, reviews |
| Search results | `/search?q=...` | Filtered results via React Query |
| Cart | `/cart` | Cart state managed via Zustand |
| Checkout | `/checkout` | Multi-step form with React Hook Form |
| Account dashboard | `/account/*` | Protected routes (auth guard) |
| Static pages | `/about`, `/contact`, `/services` | Informational content |

---

## 3. Backend API Server (Node.js / Express)

The backend is a **separate Node.js/Express server** that the React SPA communicates with via REST API calls. The React frontend uses `fetch` / React Query to call these endpoints.

### Route Structure

```
server/
├── routes/
│   ├── auth.ts              # POST /register, POST /login, POST /logout, POST /refresh
│   ├── products.ts          # GET /products, GET /products/:slug
│   ├── categories.ts        # GET /categories, GET /categories/:slug/products
│   ├── cart.ts              # GET /cart, POST /cart, PATCH /cart/items/:id, DELETE /cart/items/:id
│   ├── orders.ts            # GET /orders, POST /orders, GET /orders/:id
│   ├── checkout.ts          # POST /checkout/create-session, POST /checkout/verify-payment
│   ├── credit.ts            # GET /credit, POST /credit/apply
│   ├── pro-plan.ts          # GET /pro-plan/status, POST /pro-plan/subscribe, POST /pro-plan/cancel
│   ├── user.ts              # GET /user/profile, PATCH /user/profile, CRUD /user/addresses
│   ├── favorites.ts         # GET /favorites, POST /favorites, DELETE /favorites/:productId
│   ├── reviews.ts           # GET /reviews/:productId, POST /reviews/:productId
│   ├── search.ts            # GET /search?q=...
│   ├── promo.ts             # POST /promo/validate
│   └── admin/               # Admin-only endpoints
│       ├── products.ts
│       ├── orders.ts
│       ├── users.ts
│       └── credit.ts
├── middleware/
│   ├── auth.ts              # JWT verification middleware
│   ├── admin.ts             # Admin role check
│   └── rateLimiter.ts       # Rate limiting
├── lib/
│   ├── airtable.ts          # Airtable client & table references
│   ├── zoho.ts              # Zoho Books API client
│   ├── razorpay.ts          # Razorpay order creation & verification
│   ├── email.ts             # SendGrid email templates
│   └── redis.ts             # Upstash Redis cache client
└── index.ts                 # Express app entry point
```

### API Conventions

- **Base URL**: `VITE_API_URL` environment variable (e.g., `http://localhost:4000/api` in dev)
- **Response format**: `{ success: boolean, data?: T, error?: string, meta?: { page, totalPages, total } }`
- **Validation**: Every request body validated with Zod before processing
- **Error codes**: Standard HTTP (400, 401, 403, 404, 422, 429, 500)
- **Pagination**: `?page=1&limit=24` → returns `meta.page`, `meta.totalPages`, `meta.total`
- **Filtering**: Query params — `?category=cleaning&brand=xyz&minPrice=500&maxPrice=2000&sort=price_asc`
- **CORS**: Configured to allow requests from the React SPA origin

### React → API Communication

```typescript
// src/lib/api.ts (React frontend)
const API_BASE = import.meta.env.VITE_API_URL;

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: 'include', // send JWT cookie
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) throw new ApiError(res.status, await res.json());
  return res.json();
}
```

---

## 4. Authentication & Authorization

### Stack: Custom JWT Auth (backend) + React Auth Context (frontend)

**Providers (MVP)**:
- **Credentials** — email + password (bcrypt hashed), handled by Express `/auth/login` and `/auth/register` endpoints
- **Google OAuth** — one-click sign-in via backend OAuth flow
- **Optional (Phase 2)**: OTP-based login via SMS

### Session Strategy

| Aspect | Choice |
|--------|--------|
| Session type | JWT (stateless, stored in HTTP-only cookie set by backend) |
| Token lifetime | Access: 15 min, Refresh: 30 days |
| Cookie flags | `HttpOnly`, `Secure`, `SameSite=Lax` |
| Refresh | Silent refresh via `/auth/refresh` endpoint called by React Query |

### React Auth Integration

```typescript
// src/contexts/AuthContext.tsx (React frontend)
// Provides: user, isAuthenticated, login(), logout(), register()
// Wraps the entire app in <AuthProvider>
// Uses React Query to fetch /auth/me on mount and cache user session
```

### User Roles

| Role | Permissions |
|------|------------|
| `customer` | Browse, cart, checkout, manage own account, apply for credit |
| `admin` | All customer permissions + manage products, orders, users, credit approvals |
| `super_admin` | All admin + manage admins, system settings |

### Auth Flow

```
Register → POST /auth/register → Hash password (bcrypt, cost 12) → Store in DB → Issue JWT cookie → React redirects to /account
Login    → POST /auth/login → Verify credentials → Issue JWT cookie → React redirects
OAuth    → Redirect to /auth/google → Google consent → Callback → Create/link user → Issue JWT cookie → Redirect
Logout   → POST /auth/logout → Clear cookie → React redirects to /
```

### Route Protection (React Frontend)

Protected routes use a `<ProtectedRoute>` wrapper component that checks `AuthContext`:

| Route Pattern | Access | React Guard |
|---------------|--------|-------------|
| `/`, `/category/*`, `/product/*`, `/about`, `/contact`, `/services` | Public | None |
| `/cart`, `/checkout/*` | Authenticated | `<ProtectedRoute>` |
| `/account/*` | Authenticated (own data only) | `<ProtectedRoute>` |
| `/admin/*` | Admin role only | `<AdminRoute>` |

---

## 5. Database (Airtable)

### Why Airtable

- **No-code backend**: Visual interface for managing products, orders, users — non-technical team members can view/edit data directly
- **REST API**: Well-documented API for CRUD operations from Next.js API routes
- **Built-in views**: Kanban (order status), gallery (products), calendar (deliveries) available out of the box
- **Integrations**: Native Zapier/Make connections for automation
- **Rapid MVP**: No database migrations, no schema files — add/rename fields instantly

### Access Pattern

```typescript
// All Airtable access goes through a server-side wrapper
// src/lib/server/airtable.ts
import Airtable from 'airtable';

const base = new Airtable({ apiKey: process.env.AIRTABLE_PAT }).base(
  process.env.AIRTABLE_BASE_ID!
);

// Table references
export const tables = {
  users:          base('Users'),
  products:       base('Products'),
  categories:     base('Categories'),
  brands:         base('Brands'),
  bulkPricing:    base('Bulk Pricing Tiers'),
  orders:         base('Orders'),
  orderItems:     base('Order Items'),
  cart:           base('Cart'),
  cartItems:      base('Cart Items'),
  addresses:      base('Addresses'),
  favorites:      base('Favorites'),
  reviews:        base('Reviews'),
  shoppingLists:  base('Shopping Lists'),
  creditAccounts: base('Credit Accounts'),
  proSubscriptions: base('Pro Subscriptions'),
  promoCodes:     base('Promo Codes'),
};
```

### Airtable Base — Tables & Fields

#### Users
| Field | Type | Notes |
|-------|------|-------|
| `Email` | Email (unique) | Primary lookup |
| `PasswordHash` | Single line text | bcrypt hash (null for OAuth users) |
| `Name` | Single line text | |
| `CompanyName` | Single line text | |
| `Phone` | Phone number | |
| `GSTNumber` | Single line text | |
| `Role` | Single select | `Customer`, `Admin`, `SuperAdmin` |
| `EmailVerified` | Checkbox | |
| `Image` | URL | Avatar / OAuth profile pic |
| `Orders` | Link to Orders | |
| `Addresses` | Link to Addresses | |
| `CreditAccount` | Link to Credit Accounts | |
| `ProSubscription` | Link to Pro Subscriptions | |

#### Products
| Field | Type | Notes |
|-------|------|-------|
| `Name` | Single line text | |
| `Slug` | Single line text (unique) | URL-friendly, auto-generated |
| `SKU` | Single line text (unique) | |
| `Description` | Long text (rich) | |
| `Specs` | Long text (JSON) | Key-value pairs |
| `Images` | Attachment | Cloudinary URLs stored as attachments |
| `BasePrice` | Number (integer) | In paise (₹100 = 10000) |
| `Stock` | Number (integer) | |
| `MinOrderQty` | Number | Default 1 |
| `MaxOrderQty` | Number | Optional |
| `Unit` | Single select | `piece`, `litre`, `kg`, `pack`, `box` |
| `IsActive` | Checkbox | |
| `Tags` | Multiple select | For search/filtering |
| `Category` | Link to Categories | |
| `Brand` | Link to Brands | |
| `BulkPricingTiers` | Link to Bulk Pricing Tiers | |
| `Reviews` | Link to Reviews | |

#### Categories
| Field | Type | Notes |
|-------|------|-------|
| `Name` | Single line text | |
| `Slug` | Single line text (unique) | |
| `Description` | Long text | |
| `ImageUrl` | URL | Category banner/icon |
| `ParentCategory` | Link to Categories | Self-referencing (sub-categories) |
| `Products` | Link to Products | |

#### Orders
| Field | Type | Notes |
|-------|------|-------|
| `OrderNumber` | Autonumber / Formula | e.g., `PS-2026-00001` |
| `User` | Link to Users | |
| `Address` | Link to Addresses | |
| `Status` | Single select | `Pending`, `Confirmed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`, `Returned` |
| `Subtotal` | Number (integer) | Paise |
| `Discount` | Number (integer) | |
| `GST` | Number (integer) | |
| `ShippingCost` | Number (integer) | |
| `Total` | Formula | `Subtotal - Discount + GST + ShippingCost` |
| `PaymentMethod` | Single select | `Card`, `UPI`, `NetBanking`, `Wallet`, `CreditTerms`, `COD` |
| `RazorpayPaymentId` | Single line text | |
| `CreditUsed` | Checkbox | |
| `CreditDueDate` | Date | |
| `ProDiscount` | Checkbox | |
| `ZohoInvoiceId` | Single line text | Zoho Books invoice reference |
| `OrderItems` | Link to Order Items | |

#### Credit Accounts
| Field | Type | Notes |
|-------|------|-------|
| `User` | Link to Users (unique) | |
| `CreditLimit` | Number (integer) | Paise |
| `AvailableCredit` | Formula | `CreditLimit - SUM(outstanding orders)` |
| `Status` | Single select | `Pending`, `Approved`, `Suspended`, `Rejected` |
| `Documents` | Attachment | GST cert, bank statements, etc. |
| `ApprovedAt` | Date | |

#### Pro Subscriptions
| Field | Type | Notes |
|-------|------|-------|
| `User` | Link to Users (unique) | |
| `Plan` | Single select | `Monthly`, `Quarterly`, `Annual` |
| `Amount` | Number (integer) | Paise |
| `StartDate` | Date | |
| `EndDate` | Date | |
| `AutoRenew` | Checkbox | |
| `Status` | Single select | `Active`, `Cancelled`, `Expired` |
| `RazorpaySubscriptionId` | Single line text | |

> Additional tables (`Brands`, `Bulk Pricing Tiers`, `Cart`, `Cart Items`, `Order Items`, `Addresses`, `Favorites`, `Reviews`, `Shopping Lists`, `Promo Codes`) follow the same pattern.

### Airtable API Limits & Mitigations

| Constraint | Limit | Mitigation |
|------------|-------|------------|
| Rate limit | 5 req/sec per base | Redis cache layer for reads; batch writes |
| Records per table | 50,000 (free) / 500,000 (Team+) | Adequate for MVP; archive old orders if needed |
| Payload size | 100 records per list request | Paginate via `offset` parameter |
| Attachment size | 20MB per cell | Use Cloudinary URLs, not direct uploads |

### Caching (Redis)

Since Airtable has strict rate limits, Redis caching is **essential**:

| Key Pattern | TTL | Data |
|-------------|-----|------|
| `product:{slug}` | 5 min | Single product record |
| `products:{category}:{page}:{filters}` | 2 min | Paginated product list |
| `categories:all` | 10 min | All categories |
| `cart:{userId}` | 30 min | Cart contents |
| `user:{id}:credit` | 5 min | Credit account summary |
| `search:{hash}` | 2 min | Search results |
| `rate:{ip}` | 1 min | Rate limit counter |

**Cache invalidation**: Bust relevant cache keys on write operations (create/update/delete via API routes or Airtable webhook automations).

---

## 6. Payment Integration (Razorpay)

### Standard Payment Flow

```
1. Client: User clicks "Place Order"
2. Server: POST /api/checkout/create-session
   → Validate cart, calculate total, create Razorpay Order via API
   → Return razorpay_order_id to client
3. Client: Open Razorpay checkout modal (prefilled with order details)
   → User completes payment (Card, UPI, Net Banking, Wallet)
   → Razorpay returns: razorpay_payment_id, razorpay_order_id, razorpay_signature
4. Server: POST /api/checkout/verify-payment
   → Verify signature: HMAC-SHA256(order_id + "|" + payment_id, key_secret)
   → If valid: create Order in Airtable, deduct stock, trigger Zoho invoice, send confirmation
   → If invalid: return error, do not create order
```

### Credit Terms Payment Flow

```
1. User selects "Credit Terms" at checkout
2. Server validates: user has approved credit, available credit >= order total
3. Order created in Airtable with PaymentMethod=CreditTerms, CreditDueDate=now+45/60 days
4. CreditAccount AvailableCredit reduced by order total
5. Zoho Books invoice generated with due date (see Section 6a)
6. Razorpay Payment Link created for the invoice amount with due date
   → Link sent to customer via email/SMS for when they're ready to pay
7. Automated reminders at -7, 0, +3, +7 days from due date (via Zoho + SendGrid)
8. Customer pays via Razorpay Payment Link → webhook confirms → admin marks invoice paid → credit restored
```

### Razorpay for Pro Plan Subscriptions

```
1. User selects Pro plan tier (Monthly/Quarterly/Annual)
2. Server: Create Razorpay Subscription with appropriate plan_id
3. First charge captured → ProSubscription record created in Airtable
4. Recurring charges handled by Razorpay automatically
5. Webhooks notify our server on charge/failure/cancellation
```

### Razorpay Webhooks

| Event | Action |
|-------|--------|
| `payment.captured` | Confirm order, trigger Zoho invoice, send email |
| `payment.failed` | Mark order failed, notify user |
| `refund.processed` | Update order status, restore credit if applicable, Zoho credit note |
| `subscription.charged` | Renew Pro plan in Airtable |
| `subscription.cancelled` | Update Pro status in Airtable |
| `payment_link.paid` | Mark credit-terms invoice as paid, restore available credit |

---

## 6a. GST & Invoicing (Zoho Books)

### Why Zoho Books

- **GST-compliant** invoicing out of the box (GSTIN validation, HSN codes, e-invoicing)
- **REST API** for programmatic invoice creation from Next.js
- **Auto-generates** GST-compliant PDF invoices with company branding
- **Payment tracking** — matches payments to invoices
- **Reports** — GST returns (GSTR-1, GSTR-3B), P&L, balance sheet
- **Affordable** — Standard plan covers all B2B invoicing needs

### Integration Flow

```
1. Order confirmed (payment captured or credit terms selected)
2. Server: POST /api/zoho/create-invoice
   → Zoho Books API: Create Invoice
   → Include: customer details, GST number, line items with HSN codes, tax rates
   → Set due date: immediate (prepaid) or +45/60 days (credit terms)
3. Zoho generates GST-compliant PDF invoice
4. Store Zoho Invoice ID in Airtable Order record (ZohoInvoiceId field)
5. Invoice PDF link sent to customer via email
6. Customer can download invoice from Account Dashboard
```

### Zoho API Usage

```typescript
// src/lib/server/zoho.ts
const ZOHO_API = 'https://www.zohoapis.in/books/v3';

export async function createInvoice(order: Order, customer: User) {
  const invoice = await fetch(`${ZOHO_API}/invoices?organization_id=${ORG_ID}`, {
    method: 'POST',
    headers: {
      'Authorization': `Zoho-oauthtoken ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      customer_id: customer.zohoCustomerId,
      gst_no: customer.gstNumber,
      invoice_number: order.orderNumber,
      date: new Date().toISOString().split('T')[0],
      due_date: order.creditDueDate || new Date().toISOString().split('T')[0],
      line_items: order.items.map(item => ({
        name: item.productName,
        hsn_or_sac: item.hsnCode,
        quantity: item.quantity,
        rate: item.unitPrice / 100, // Convert paise to rupees
        tax_id: item.taxId, // GST tax rate (5%, 12%, 18%, 28%)
      })),
    }),
  });
  return invoice.json();
}
```

### Zoho Webhooks / Automations

| Event | Action |
|-------|--------|
| Invoice created | Send PDF to customer email |
| Payment recorded | Update Airtable order status, restore credit if applicable |
| Invoice overdue | Trigger reminder email via SendGrid |
| Credit note created | Process refund via Razorpay |

---

## 7. Image Management (Cloudinary)

### Upload Flow

```
1. Admin uploads product image via admin panel
2. Server: Cloudinary Upload API (signed upload from server, NOT client)
3. Store returned URL in Product Images attachment field (Airtable)
4. Serve via Cloudinary CDN with transformations
```

### Transformation Presets

| Context | Transformation | Size |
|---------|---------------|------|
| Product thumbnail (card) | `c_fill,w_400,h_400,q_80,f_auto` | ~30KB |
| Product gallery (PDP) | `c_fill,w_800,h_800,q_85,f_auto` | ~80KB |
| Product zoom | `c_fit,w_1600,h_1600,q_90,f_auto` | ~200KB |
| Category banner | `c_fill,w_1200,h_400,q_80,f_auto` | ~60KB |
| Thumbnail strip | `c_fill,w_100,h_100,q_70,f_auto` | ~5KB |

Use standard `<img>` tags with `loading="lazy"` and Cloudinary URL transformations in React components. Consider a reusable `<CloudinaryImage>` React component for consistent usage.

---

## 8. Email System (SendGrid)

### Transactional Emails

| Trigger | Template | Recipients |
|---------|----------|-----------|
| Registration | Welcome + verify email | User |
| Order placed | Order confirmation + items | User |
| Order shipped | Shipping confirmation + tracking | User |
| Order delivered | Delivery confirmation + review prompt | User |
| Invoice generated | Invoice PDF attached | User |
| Credit approved | Credit limit details | User |
| Payment reminder | Due date + amount + pay link | User |
| Pro plan activated | Welcome + benefits + account manager | User |
| Pro plan expiring | Renewal reminder (7 days before) | User |
| New order (admin) | Order summary | Admin |
| Credit application | Review request | Admin |

---

## 9. Security Implementation

### Input Validation

```typescript
// Every API route follows this pattern:
import { z } from 'zod';

const createOrderSchema = z.object({
  addressId: z.string().cuid(),
  deliveryMethod: z.enum(['STANDARD', 'EXPRESS', 'SAME_DAY']),
  paymentMethod: z.enum(['CARD', 'UPI', 'NET_BANKING', 'WALLET', 'CREDIT_TERMS', 'COD']),
  promoCode: z.string().optional(),
});

// In route handler:
const body = createOrderSchema.parse(await req.json()); // throws on invalid
```

### Rate Limiting

| Route Group | Limit | Window |
|-------------|-------|--------|
| Auth endpoints | 10 req | 1 min |
| Search | 30 req | 1 min |
| Cart operations | 60 req | 1 min |
| General API | 100 req | 1 min |
| Admin API | 200 req | 1 min |

### Headers (via Express middleware / hosting config)

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://checkout.razorpay.com; ...
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

---

## 10. Testing Strategy

| Layer | Tool | Coverage Target |
|-------|------|----------------|
| Unit tests (React) | Vitest + React Testing Library | Components, hooks, utilities — 80% |
| API tests (Backend) | Jest + supertest | All API routes — 90% |
| Integration | Playwright or Cypress | Critical flows (browse → cart → checkout) |
| Type checking | `tsc --noEmit` | 100% (CI gate) |
| Linting | ESLint + Prettier | 100% (CI gate) |

### CI Pipeline (GitHub Actions)

```
on push/PR → Install → Lint → Type Check → Unit Tests (Vitest) → Build (Vite) → E2E Tests → Deploy Preview
on merge to main → All above → Deploy to Production
```

---

## 11. Monitoring & Observability

| Tool | Purpose |
|------|---------|
| **Sentry** | Error tracking, performance traces |
| **Vercel Analytics** | Web Vitals, page performance |
| **Google Analytics 4** | Traffic, conversions, user behavior |
| **UptimeRobot** | Uptime monitoring, alert on downtime |
| **Zoho Books Reports** | GST returns, revenue, outstanding invoices |

### Key Alerts

- Error rate > 1% in 5 min window → Slack + Email
- API p95 latency > 1s → Slack
- Payment webhook failure → Immediate email to admin
- Credit payment overdue > 7 days → Admin notification

---

## 12. Deployment

### Infrastructure

| Component | Service | Tier |
|-----------|---------|------|
| React Frontend (SPA) | Vercel / Netlify / Cloudflare Pages | Static hosting |
| Backend API | Railway / Render / VPS | Node.js hosting |
| Database | Airtable | Team plan (50,000+ records/table) |
| Cache | Upstash Redis | Serverless |
| Images | Cloudinary | Free tier (25GB) |
| Invoicing & GST | Zoho Books | Standard plan |
| DNS + CDN | Cloudflare | Free |
| Domain | Custom `.com` | — |

### Environment Setup

```
├── Development  → React: localhost:5173, API: localhost:4000, Airtable dev base
├── Staging      → React: Preview deploy (per PR), API: staging server, Airtable staging base
└── Production   → React: CDN-hosted SPA, API: production server, Airtable production base
```

### Environment Variables

**React Frontend (`.env`):**
```env
VITE_API_URL=http://localhost:4000/api
VITE_APP_URL=https://primeserve.com
VITE_GA_ID=G-XXXXXXX
VITE_RAZORPAY_KEY_ID=rzp_live_...
```

**Backend API (`.env`):**
```env
# App
NODE_ENV=production
PORT=4000
FRONTEND_URL=https://primeserve.com

# Airtable
AIRTABLE_PAT=pat...                    # Personal Access Token
AIRTABLE_BASE_ID=app...                 # Base ID from Airtable URL

# Cache
REDIS_URL=redis://...

# Auth
JWT_SECRET=<random-64-char>
JWT_REFRESH_SECRET=<random-64-char>
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# Payments (Razorpay)
RAZORPAY_KEY_ID=rzp_live_...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...

# Invoicing (Zoho Books)
ZOHO_CLIENT_ID=...
ZOHO_CLIENT_SECRET=...
ZOHO_REFRESH_TOKEN=...
ZOHO_ORGANIZATION_ID=...

# Images
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Email
SENDGRID_API_KEY=SG....
SENDGRID_FROM_EMAIL=orders@primeserve.com

# Sentry
SENTRY_DSN=https://...@sentry.io/...
```

---

## 13. Project Setup Commands

### React Frontend

```bash
# Initialize React + Vite project
npm create vite@latest ./ -- --template react-ts

# Core dependencies
npm install react-router-dom zustand @tanstack/react-query zod react-hook-form @hookform/resolvers

# UI & Utilities
npm install lucide-react react-helmet-async sonner embla-carousel-react recharts react-dropzone clsx

# Dev dependencies
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Backend API

```bash
# Initialize backend (in /server directory)
npm init -y
npm install express cors dotenv airtable razorpay zod bcrypt jsonwebtoken cookie-parser
npm install -D typescript @types/express @types/node @types/cors @types/bcrypt @types/jsonwebtoken tsx nodemon
```

```
# No database migration needed — tables are managed visually in Airtable
# Go to https://airtable.com → create a new base → add tables per schema above
```

---

## 14. Folder Conventions

### React Frontend (`src/`)

| Directory | Convention |
|-----------|-----------|
| `src/components/ui/` | Reusable design system components (Button, Card, Badge, Input) |
| `src/components/layout/` | Layout components (Navbar, Footer, Sidebar, Container) |
| `src/components/[feature]/` | Feature components colocated with their types (ProductCard, CartItem) |
| `src/pages/` | Route-level page components (HomePage, CategoryPage, ProductPage) |
| `src/lib/` | Pure utilities, API client (`api.ts`), formatters, validators |
| `src/hooks/` | Custom React hooks (`useCart.ts`, `useSearch.ts`, `useAuth.ts`) |
| `src/stores/` | Zustand stores (`cartStore.ts`, `uiStore.ts`) |
| `src/contexts/` | React Context providers (`AuthContext.tsx`, `QueryProvider.tsx`) |
| `src/types/` | Shared TypeScript types/interfaces |
| `src/styles/` | CSS files — `tokens.css` (design system), `globals.css`, component styles |
| `src/assets/` | Static images, icons, fonts |

### Backend API (`server/`)

| Directory | Convention |
|-----------|-----------|
| `server/routes/` | Express route handlers, one file per resource |
| `server/middleware/` | Auth, admin, rate limiting middleware |
| `server/lib/` | Airtable client, Zoho, Razorpay, SendGrid, Redis wrappers |
| `server/types/` | Backend TypeScript types |
