// ════════════════════════════════════════════════════════════
//   PrimeServe — Checkout Store (Zustand)
//   Multi-step checkout wizard state management
// ════════════════════════════════════════════════════════════

import { create } from 'zustand';
import type { Address, PaymentMethod } from '../types';

export type CheckoutStep = 1 | 2 | 3;

interface CheckoutState {
    currentStep: CheckoutStep;
    shippingAddress: Address | null;
    paymentMethod: PaymentMethod | null;
    agreedToTerms: boolean;
    orderPlaced: boolean;

    // Navigation
    setStep: (step: CheckoutStep) => void;
    nextStep: () => void;
    prevStep: () => void;

    // Data
    setShippingAddress: (address: Address) => void;
    setPaymentMethod: (method: PaymentMethod) => void;
    setAgreedToTerms: (agreed: boolean) => void;
    setOrderPlaced: (placed: boolean) => void;

    // Reset
    resetCheckout: () => void;
}

const INITIAL_STATE = {
    currentStep: 1 as CheckoutStep,
    shippingAddress: null,
    paymentMethod: null,
    agreedToTerms: false,
    orderPlaced: false,
};

export const useCheckoutStore = create<CheckoutState>()((set) => ({
    ...INITIAL_STATE,

    setStep: (step) => set({ currentStep: step }),

    nextStep: () =>
        set((state) => ({
            currentStep: Math.min(state.currentStep + 1, 3) as CheckoutStep,
        })),

    prevStep: () =>
        set((state) => ({
            currentStep: Math.max(state.currentStep - 1, 1) as CheckoutStep,
        })),

    setShippingAddress: (address) => set({ shippingAddress: address }),
    setPaymentMethod: (method) => set({ paymentMethod: method }),
    setAgreedToTerms: (agreed) => set({ agreedToTerms: agreed }),
    setOrderPlaced: (placed) => set({ orderPlaced: placed }),

    resetCheckout: () => set(INITIAL_STATE),
}));
