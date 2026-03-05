// ════════════════════════════════════════════════════════════
//   PrimeServe — Payment Method Step (Step 2)
//   6 payment options as selectable cards
// ════════════════════════════════════════════════════════════

import {
    CreditCard,
    Smartphone,
    Landmark,
    Wallet,
    FileText,
    Banknote,
    ArrowLeft,
} from 'lucide-react';
import { useCheckoutStore } from '../../stores/checkoutStore';
import type { PaymentMethod } from '../../types';

interface PaymentOption {
    id: PaymentMethod;
    label: string;
    description: string;
    icon: React.ReactNode;
    extra?: string;
}

const PAYMENT_OPTIONS: PaymentOption[] = [
    {
        id: 'card',
        label: 'Credit / Debit Card',
        description: 'Visa, Mastercard, Rupay',
        icon: <CreditCard size={24} />,
    },
    {
        id: 'upi',
        label: 'UPI',
        description: 'GPay, PhonePe, Paytm',
        icon: <Smartphone size={24} />,
    },
    {
        id: 'netbanking',
        label: 'Net Banking',
        description: 'All major banks supported',
        icon: <Landmark size={24} />,
    },
    {
        id: 'wallet',
        label: 'Wallet',
        description: 'Paytm, Amazon Pay, etc.',
        icon: <Wallet size={24} />,
    },
    {
        id: 'credit-terms',
        label: 'Credit Terms',
        description: 'Pay later with credit line',
        icon: <FileText size={24} />,
        extra: 'Available limit: ₹3,50,000',
    },
    {
        id: 'cod',
        label: 'Cash on Delivery',
        description: 'Pay when order arrives',
        icon: <Banknote size={24} />,
    },
];

interface PaymentMethodStepProps {
    onContinue: () => void;
    onBack: () => void;
}

export function PaymentMethodStep({ onContinue, onBack }: PaymentMethodStepProps) {
    const { paymentMethod, setPaymentMethod } = useCheckoutStore();

    const handleSelect = (method: PaymentMethod) => {
        setPaymentMethod(method);
    };

    const handleContinue = () => {
        if (!paymentMethod) return;
        onContinue();
    };

    return (
        <div className="checkout-step payment-step">
            <h2 className="checkout-step__title">Payment Method</h2>
            <p className="checkout-step__subtitle">
                Choose how you'd like to pay for your order
            </p>

            <div className="payment-step__options">
                {PAYMENT_OPTIONS.map((option) => {
                    const isSelected = paymentMethod === option.id;
                    return (
                        <button
                            key={option.id}
                            type="button"
                            className={`payment-step__card${isSelected ? ' payment-step__card--selected' : ''
                                }`}
                            onClick={() => handleSelect(option.id)}
                            aria-pressed={isSelected}
                        >
                            <span className="payment-step__card-icon">
                                {option.icon}
                            </span>
                            <div className="payment-step__card-info">
                                <span className="payment-step__card-label">
                                    {option.label}
                                </span>
                                <span className="payment-step__card-desc">
                                    {option.description}
                                </span>
                                {option.extra && (
                                    <span className="payment-step__card-extra">
                                        {option.extra}
                                    </span>
                                )}
                            </div>
                            <span className="payment-step__card-radio">
                                <span
                                    className={`payment-step__radio-dot${isSelected ? ' payment-step__radio-dot--active' : ''
                                        }`}
                                />
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="checkout-step__actions checkout-step__actions--between">
                <button
                    type="button"
                    className="btn btn-secondary checkout-step__back"
                    onClick={onBack}
                >
                    <ArrowLeft size={16} />
                    Back
                </button>
                <button
                    type="button"
                    className="btn btn-primary btn-lg checkout-step__continue"
                    onClick={handleContinue}
                    disabled={!paymentMethod}
                >
                    Review Order
                </button>
            </div>
        </div>
    );
}
