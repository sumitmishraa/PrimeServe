// ════════════════════════════════════════════════════════════
// PrimeServe — Shared TypeScript Types
// ════════════════════════════════════════════════════════════

/** Product category */
export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    itemCount: number;
}

/** Bulk pricing tier */
export interface PricingTier {
    minQty: number;
    maxQty: number | null;
    price: number;
}

/** Product listing */
export interface Product {
    id: string;
    name: string;
    slug: string;
    sku: string;
    description: string;
    shortDescription: string;
    categoryId: string;
    categoryName: string;
    brandId: string;
    brandName: string;
    price: number;
    compareAtPrice?: number;
    pricingTiers: PricingTier[];
    images: string[];
    stock: number;
    stockStatus: 'in-stock' | 'low-stock' | 'out-of-stock';
    unit: string;
    minOrderQty: number;
    isFeatured: boolean;
    rating: number;
    reviewCount: number;
    tags: string[];
}

/** Cart item */
export interface CartItem {
    productId: string;
    product: Product;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}

/** User address */
export interface Address {
    id: string;
    companyName: string;
    contactPerson: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    pincode: string;
    gstNumber?: string;
    isDefault: boolean;
}

/** Order status */
export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'refunded';

/** Payment method */
export type PaymentMethod =
    | 'card'
    | 'upi'
    | 'netbanking'
    | 'wallet'
    | 'credit-terms'
    | 'cod';

/** Delivery method */
export interface DeliveryMethod {
    id: string;
    name: string;
    description: string;
    price: number;
    estimatedDays: string;
}

/** Order */
export interface Order {
    id: string;
    orderNumber: string;
    userId: string;
    items: CartItem[];
    shippingAddress: Address;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    subtotal: number;
    bulkDiscount: number;
    gst: number;
    shippingCost: number;
    total: number;
    status: OrderStatus;
    createdAt: string;
    updatedAt: string;
}

/** User */
export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'customer' | 'admin';
    companyName?: string;
    avatarUrl?: string;
    isPro: boolean;
    creditLimit?: number;
    creditUsed?: number;
}

/** API response wrapper */
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    meta?: {
        page: number;
        totalPages: number;
        total: number;
    };
}

// ── Extended Types for New Pages ──────────────────────────

/** Sub-category */
export interface SubCategory {
    id: string;
    name: string;
    slug: string;
    productCount?: number;
}

/** Extended category with subcategories */
export interface CategoryWithSubs extends Category {
    subCategories: SubCategory[];
}

/** Pro Plan interval */
export type PlanInterval = 'monthly' | 'quarterly' | 'annual';

/** Pro Plan */
export interface ProPlan {
    id: string;
    name: string;
    interval: PlanInterval;
    price: number; // in paise
    originalPrice?: number; // in paise (for showing discount)
    discountPercentage?: number;
    features: string[];
    isRecommended?: boolean;
}

/** Pro Subscription */
export interface ProSubscription {
    id: string;
    userId: string;
    planId: string;
    status: 'active' | 'cancelled' | 'expired';
    startDate: string;
    endDate: string;
    autoRenew: boolean;
}

/** Invoice status */
export type InvoiceStatus = 'pending' | 'paid' | 'overdue';

/** Invoice */
export interface Invoice {
    id: string;
    userId: string;
    orderId: string;
    invoiceNumber: string;
    amount: number; // in paise
    status: InvoiceStatus;
    issueDate: string;
    dueDate: string;
    paidDate?: string;
}

/** Credit transaction */
export interface CreditTransaction {
    id: string;
    userId: string;
    type: 'purchase' | 'payment' | 'adjustment';
    amount: number; // in paise
    balance: number; // in paise after transaction
    description: string;
    createdAt: string;
    relatedOrderId?: string;
}

/** Contact form subject */
export type ContactSubject =
    | 'general'
    | 'credit-terms'
    | 'pro-plan'
    | 'support'
    | 'bulk-order';

/** Contact form data */
export interface ContactFormData {
    name: string;
    company: string;
    email: string;
    phone: string;
    subject: ContactSubject;
    message: string;
    attachment?: File;
}

/** Product filter criteria */
export interface ProductFilters {
    category?: string;
    subCategory?: string;
    brands?: string[];
    priceMin?: number;
    priceMax?: number;
    rating?: number;
    inStock?: boolean;
}

/** Sort options */
export type SortOption =
    | 'relevance'
    | 'price-asc'
    | 'price-desc'
    | 'newest'
    | 'best-selling'
    | 'rating';

/** Toast notification */
export interface ToastNotification {
    id: string;
    type: 'success' | 'error' | 'warning' | 'info';
    message: string;
    duration?: number;
}
