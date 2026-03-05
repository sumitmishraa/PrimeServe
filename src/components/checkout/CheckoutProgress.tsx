// ════════════════════════════════════════════════════════════
//   PrimeServe — Checkout Progress Indicator
//   3-step horizontal stepper: Shipping → Payment → Review
// ════════════════════════════════════════════════════════════

import { Check, MapPin, CreditCard, ClipboardCheck } from 'lucide-react';
import type { CheckoutStep } from '../../stores/checkoutStore';

interface CheckoutProgressProps {
    currentStep: CheckoutStep;
    onStepClick?: (step: CheckoutStep) => void;
}

const STEPS = [
    { step: 1 as CheckoutStep, label: 'Shipping', icon: MapPin },
    { step: 2 as CheckoutStep, label: 'Payment', icon: CreditCard },
    { step: 3 as CheckoutStep, label: 'Review', icon: ClipboardCheck },
];

export function CheckoutProgress({ currentStep, onStepClick }: CheckoutProgressProps) {
    return (
        <div className="checkout-progress" role="navigation" aria-label="Checkout steps">
            {STEPS.map(({ step, label, icon: Icon }, index) => {
                const isCompleted = step < currentStep;
                const isActive = step === currentStep;
                const isUpcoming = step > currentStep;
                const isClickable = isCompleted && onStepClick;

                const statusClass = isCompleted
                    ? 'checkout-progress__step--completed'
                    : isActive
                        ? 'checkout-progress__step--active'
                        : 'checkout-progress__step--upcoming';

                return (
                    <div key={step} className="checkout-progress__item">
                        {/* Connector line (not for first step) */}
                        {index > 0 && (
                            <div
                                className={`checkout-progress__connector ${isCompleted || isActive
                                        ? 'checkout-progress__connector--filled'
                                        : ''
                                    }`}
                            />
                        )}

                        <button
                            className={`checkout-progress__step ${statusClass}`}
                            onClick={() => isClickable && onStepClick(step)}
                            disabled={isUpcoming}
                            aria-current={isActive ? 'step' : undefined}
                            aria-label={`${label}${isCompleted ? ' (completed)' : isActive ? ' (current)' : ''}`}
                            type="button"
                        >
                            <span className="checkout-progress__circle">
                                {isCompleted ? <Check size={16} /> : <Icon size={16} />}
                            </span>
                            <span className="checkout-progress__label">{label}</span>
                            <span className="checkout-progress__number">
                                Step {step}
                            </span>
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
