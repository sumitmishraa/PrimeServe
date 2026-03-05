// ════════════════════════════════════════════════════════════
//   PrimeServe — Cart Store (Zustand + localStorage persist)
//   Shopping cart state management
// ════════════════════════════════════════════════════════════

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';
import { getTierPrice } from '../lib/utils';

// ── Store State ───────────────────────────────────────────

interface CartState {
    items: CartItem[];

    // Actions
    addItem: (product: Product, quantity?: number) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
}

// ── Helper: recalculate line-item pricing ──────────────────

function computeLineItem(product: Product, quantity: number): CartItem {
    const unitPrice = getTierPrice(quantity, product.pricingTiers, product.price);
    return {
        productId: product.id,
        product,
        quantity,
        unitPrice,
        subtotal: unitPrice * quantity,
    };
}

// ── Store ─────────────────────────────────────────────────

export const useCartStore = create<CartState>()(
    persist(
        (set) => ({
            items: [],

            addItem: (product: Product, quantity = 1) =>
                set((state) => {
                    const existing = state.items.find(
                        (item) => item.productId === product.id
                    );

                    if (existing) {
                        const newQty = existing.quantity + quantity;
                        return {
                            items: state.items.map((item) =>
                                item.productId === product.id
                                    ? computeLineItem(product, newQty)
                                    : item
                            ),
                        };
                    }

                    return {
                        items: [...state.items, computeLineItem(product, quantity)],
                    };
                }),

            removeItem: (productId: string) =>
                set((state) => ({
                    items: state.items.filter(
                        (item) => item.productId !== productId
                    ),
                })),

            updateQuantity: (productId: string, quantity: number) =>
                set((state) => {
                    if (quantity <= 0) {
                        return {
                            items: state.items.filter(
                                (item) => item.productId !== productId
                            ),
                        };
                    }

                    return {
                        items: state.items.map((item) =>
                            item.productId === productId
                                ? computeLineItem(item.product, quantity)
                                : item
                        ),
                    };
                }),

            clearCart: () => set({ items: [] }),
        }),
        {
            name: 'primeserve-cart', // localStorage key
        }
    )
);

// ── Derived / Computed selectors ──────────────────────────
//    Use these as standalone functions or selectors

/** Total number of items (sum of all quantities) */
export function selectItemCount(state: CartState): number {
    return state.items.reduce((sum, item) => sum + item.quantity, 0);
}

/** Subtotal in paise (sum of all line subtotals) */
export function selectSubtotal(state: CartState): number {
    return state.items.reduce((sum, item) => sum + item.subtotal, 0);
}

/**
 * Bulk discount: difference between what the customer would pay at base
 * price vs. what they actually pay at their tier price.
 */
export function selectBulkDiscount(state: CartState): number {
    return state.items.reduce((savings, item) => {
        const baseCost = item.product.price * item.quantity;
        const tierCost = item.subtotal;
        return savings + Math.max(0, baseCost - tierCost);
    }, 0);
}

/** GST at 18% of (subtotal − bulkDiscount) */
export function selectGst(state: CartState): number {
    const subtotal = selectSubtotal(state);
    return Math.round(subtotal * 0.18);
}

/** Shipping: free above ₹2,000 (200000 paise), else ₹250 (25000 paise) */
export function selectShipping(state: CartState): number {
    if (state.items.length === 0) return 0;
    const subtotal = selectSubtotal(state);
    return subtotal >= 200000 ? 0 : 25000;
}

/** Grand total: subtotal + GST + shipping */
export function selectTotal(state: CartState): number {
    const subtotal = selectSubtotal(state);
    const gst = selectGst(state);
    const shipping = selectShipping(state);
    return subtotal + gst + shipping;
}
