// ════════════════════════════════════════════════════════════
//   PrimeServe — Review Step (Step 3)
//   Full order review with edit links, T&C, and place order
// ════════════════════════════════════════════════════════════

import { useState } from 'react';
import {
    MapPin,
    CreditCard,
    Truck,
    Edit2,
    ArrowLeft,
    ShieldCheck,
    CheckCircle2,
    Crown,
} from 'lucide-react';
import { useCheckoutStore } from '../../stores/checkoutStore';
import {
    useCartStore,
    selectSubtotal,
    selectBulkDiscount,
    selectGst,
    selectShipping,
    selectTotal,
} from '../../stores/cartStore';
import { formatPrice } from '../../lib/utils';
import type { CheckoutStep } from '../../stores/checkoutStore';

const PAYMENT_LABELS: Record<string, string> = {
    card: 'Credit / Debit Card',
    upi: 'UPI',
    netbanking: 'Net Banking',
    wallet: 'Wallet',
    'credit-terms': 'Credit Terms',
    cod: 'Cash on Delivery',
};

interface ReviewStepProps {
    onBack: () => void;
    onEditStep: (step: CheckoutStep) => void;
    isPro?: boolean;
}

export function ReviewStep({ onBack, onEditStep, isPro = false }: ReviewStepProps) {
    const { shippingAddress, paymentMethod, agreedToTerms, setAgreedToTerms, setOrderPlaced } =
        useCheckoutStore();
    const cartItems = useCartStore((s) => s.items);
    const clearCart = useCartStore((s) => s.clearCart);
    const subtotal = useCartStore(selectSubtotal);
    const bulkDiscount = useCartStore(selectBulkDiscount);
    const gst = useCartStore(selectGst);
    const shipping = useCartStore(selectShipping);
    const total = useCartStore(selectTotal);
    const [isPlacing, setIsPlacing] = useState(false);

    const deliveryTime = isPro ? 'Within 24 hours' : 'Within 48 hours';

    const handlePlaceOrder = () => {
        if (!agreedToTerms) return;
        setIsPlacing(true);
        // Simulate order placement
        setTimeout(() => {
            setOrderPlaced(true);
            clearCart();
            setIsPlacing(false);
        }, 1500);
    };

    return (
        <div className="checkout-step review-step">
            <h2 className="checkout-step__title">Review Your Order</h2>
            <p className="checkout-step__subtitle">
                Please verify all details before placing your order
            </p>

            {/* ── Shipping Address ──────────────────────── */}
            <div className="review-step__section">
                <div className="review-step__section-header">
                    <div className="review-step__section-icon">
                        <MapPin size={18} />
                    </div>
                    <h3 className="review-step__section-title">Shipping Address</h3>
                    <button
                        type="button"
                        className="review-step__edit"
                        onClick={() => onEditStep(1)}
                    >
                        <Edit2 size={14} />
                        Edit
                    </button>
                </div>
                {shippingAddress && (
                    <div className="review-step__section-body">
                        <p className="review-step__name">
                            {shippingAddress.companyName}
                        </p>
                        <p>{shippingAddress.contactPerson}</p>
                        <p>{shippingAddress.addressLine1}</p>
                        {shippingAddress.addressLine2 && (
                            <p>{shippingAddress.addressLine2}</p>
                        )}
                        <p>
                            {shippingAddress.city}, {shippingAddress.state}{' '}
                            {shippingAddress.pincode}
                        </p>
                        <p>{shippingAddress.phone}</p>
                        {shippingAddress.gstNumber && (
                            <p className="review-step__gst">
                                GST: {shippingAddress.gstNumber}
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* ── Payment Method ────────────────────────── */}
            <div className="review-step__section">
                <div className="review-step__section-header">
                    <div className="review-step__section-icon">
                        <CreditCard size={18} />
                    </div>
                    <h3 className="review-step__section-title">Payment Method</h3>
                    <button
                        type="button"
                        className="review-step__edit"
                        onClick={() => onEditStep(2)}
                    >
                        <Edit2 size={14} />
                        Edit
                    </button>
                </div>
                <div className="review-step__section-body">
                    <p className="review-step__name">
                        {paymentMethod ? PAYMENT_LABELS[paymentMethod] : '—'}
                    </p>
                </div>
            </div>

            {/* ── Delivery Info ─────────────────────────── */}
            <div className="review-step__section">
                <div className="review-step__section-header">
                    <div className="review-step__section-icon">
                        <Truck size={18} />
                    </div>
                    <h3 className="review-step__section-title">Delivery</h3>
                </div>
                <div className="review-step__section-body">
                    <div className="review-step__delivery-badge">
                        {isPro && <Crown size={14} />}
                        <span>{deliveryTime}</span>
                        {isPro && (
                            <span className="review-step__pro-tag">Pro</span>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Order Items ──────────────────────────── */}
            <div className="review-step__section">
                <h3 className="review-step__section-title review-step__section-title--standalone">
                    Order Items ({cartItems.length})
                </h3>
                <div className="review-step__items">
                    {cartItems.map((item) => (
                        <div key={item.productId} className="review-step__item">
                            <div className="review-step__item-image">
                                <img
                                    src={
                                        item.product.images[0] ||
                                        '/images/placeholder.jpg'
                                    }
                                    alt={item.product.name}
                                />
                            </div>
                            <div className="review-step__item-info">
                                <span className="review-step__item-name">
                                    {item.product.name}
                                </span>
                                <span className="review-step__item-meta">
                                    Qty: {item.quantity} × {formatPrice(item.unitPrice)}
                                </span>
                            </div>
                            <span className="review-step__item-total">
                                {formatPrice(item.subtotal)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Price Breakdown ───────────────────────── */}
            <div className="review-step__breakdown">
                <div className="review-step__breakdown-line">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>
                {bulkDiscount > 0 && (
                    <div className="review-step__breakdown-line review-step__breakdown-line--discount">
                        <span>Bulk Discount</span>
                        <span>−{formatPrice(bulkDiscount)}</span>
                    </div>
                )}
                <div className="review-step__breakdown-line">
                    <span>GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                </div>
                <div className="review-step__breakdown-line">
                    <span>Shipping</span>
                    <span>
                        {shipping === 0 ? (
                            <span className="review-step__free">FREE</span>
                        ) : (
                            formatPrice(shipping)
                        )}
                    </span>
                </div>
                <div className="review-step__breakdown-total">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                </div>
            </div>

            {/* ── T&C Checkbox ──────────────────────────── */}
            <label className="review-step__terms">
                <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                />
                <span>
                    I agree to the{' '}
                    <a href="/terms" target="_blank" rel="noopener noreferrer">
                        Terms & Conditions
                    </a>{' '}
                    and{' '}
                    <a href="/privacy" target="_blank" rel="noopener noreferrer">
                        Privacy Policy
                    </a>
                </span>
            </label>

            {/* ── Actions ──────────────────────────────── */}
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
                    className="btn btn-primary btn-lg checkout-step__continue checkout-step__place-order"
                    onClick={handlePlaceOrder}
                    disabled={!agreedToTerms || isPlacing}
                >
                    {isPlacing ? (
                        <>
                            <span className="spinner spinner--sm" />
                            Placing Order…
                        </>
                    ) : (
                        <>
                            <ShieldCheck size={18} />
                            Place Order
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

// ── Order Success State ──────────────────────────────────

export function OrderSuccess() {
    const resetCheckout = useCheckoutStore((s) => s.resetCheckout);

    return (
        <div className="order-success">
            <div className="order-success__icon">
                <CheckCircle2 size={64} strokeWidth={1.5} />
            </div>
            <h2 className="order-success__title">Order Placed Successfully!</h2>
            <p className="order-success__text">
                Thank you for your order. We'll send you a confirmation email with
                your order details and tracking information.
            </p>
            <p className="order-success__order-id">
                Order #PS2026-{String(Date.now()).slice(-6)}
            </p>
            <div className="order-success__actions">
                <a
                    href="/"
                    className="btn btn-primary btn-lg"
                    onClick={() => resetCheckout()}
                >
                    Back to Home
                </a>
                <a href="/products" className="btn btn-secondary btn-lg">
                    Continue Shopping
                </a>
            </div>
        </div>
    );
}
