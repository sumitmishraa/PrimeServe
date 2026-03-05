// ════════════════════════════════════════════════════════════
//   PrimeServe — Checkout Page
//   3-step checkout wizard container
// ════════════════════════════════════════════════════════════

import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../stores/cartStore';
import { useCheckoutStore } from '../stores/checkoutStore';
import type { CheckoutStep } from '../stores/checkoutStore';
import { CheckoutProgress } from '../components/checkout/CheckoutProgress';
import { ShippingAddressForm } from '../components/checkout/ShippingAddressForm';
import { PaymentMethodStep } from '../components/checkout/PaymentMethodStep';
import { ReviewStep, OrderSuccess } from '../components/checkout/ReviewStep';
import { CheckoutSummary } from '../components/checkout/CheckoutSummary';
import './CheckoutPage.css';

export function CheckoutPage() {
    const navigate = useNavigate();
    const cartItems = useCartStore((s) => s.items);
    const { currentStep, setStep, nextStep, prevStep, orderPlaced, resetCheckout } =
        useCheckoutStore();

    // Redirect to cart if empty (and no order was just placed)
    useEffect(() => {
        if (cartItems.length === 0 && !orderPlaced) {
            navigate('/cart');
        }
    }, [cartItems.length, orderPlaced, navigate]);

    // Scroll to top when step changes
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentStep]);

    // Reset checkout state when leaving the page
    useEffect(() => {
        return () => {
            if (orderPlaced) {
                resetCheckout();
            }
        };
    }, [orderPlaced, resetCheckout]);

    // Order success state
    if (orderPlaced) {
        return (
            <main className="checkout-page">
                <div className="checkout-page__container">
                    <OrderSuccess />
                </div>
            </main>
        );
    }

    // Empty cart guard
    if (cartItems.length === 0) {
        return null;
    }

    const handleEditStep = (step: CheckoutStep) => {
        setStep(step);
    };

    return (
        <main className="checkout-page">
            <div className="checkout-page__container">
                {/* Progress indicator */}
                <CheckoutProgress
                    currentStep={currentStep}
                    onStepClick={handleEditStep}
                />

                <div className="checkout-page__content">
                    {/* Active step */}
                    <div className="checkout-page__step">
                        {currentStep === 1 && (
                            <ShippingAddressForm onContinue={nextStep} />
                        )}
                        {currentStep === 2 && (
                            <PaymentMethodStep
                                onContinue={nextStep}
                                onBack={prevStep}
                            />
                        )}
                        {currentStep === 3 && (
                            <ReviewStep
                                onBack={prevStep}
                                onEditStep={handleEditStep}
                                isPro={false}
                            />
                        )}
                    </div>

                    {/* Persistent sidebar */}
                    <CheckoutSummary isPro={false} />
                </div>
            </div>
        </main>
    );
}
