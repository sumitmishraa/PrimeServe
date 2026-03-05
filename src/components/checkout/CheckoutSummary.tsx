// ════════════════════════════════════════════════════════════
//   PrimeServe — Checkout Summary Sidebar
//   Persistent across all checkout steps
// ════════════════════════════════════════════════════════════

import { Truck, Crown } from 'lucide-react';
import {
    useCartStore,
    selectSubtotal,
    selectGst,
    selectShipping,
    selectTotal,
    selectItemCount,
} from '../../stores/cartStore';
import { formatPrice } from '../../lib/utils';

interface CheckoutSummaryProps {
    isPro?: boolean;
}

export function CheckoutSummary({ isPro = false }: CheckoutSummaryProps) {
    const items = useCartStore((s) => s.items);
    const subtotal = useCartStore(selectSubtotal);
    const gst = useCartStore(selectGst);
    const shipping = useCartStore(selectShipping);
    const total = useCartStore(selectTotal);
    const itemCount = useCartStore(selectItemCount);
    const deliveryTime = isPro ? '24 hours' : '48 hours';

    return (
        <aside className="checkout-summary glass" aria-label="Order summary">
            <h3 className="checkout-summary__title">
                Order Summary
                <span className="checkout-summary__count">
                    ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                </span>
            </h3>

            {/* Compact item list */}
            <div className="checkout-summary__items">
                {items.map((item) => (
                    <div key={item.productId} className="checkout-summary__item">
                        <div className="checkout-summary__item-image">
                            <img
                                src={item.product.images[0] || '/images/placeholder.jpg'}
                                alt={item.product.name}
                            />
                        </div>
                        <div className="checkout-summary__item-info">
                            <span className="checkout-summary__item-name">
                                {item.product.name}
                            </span>
                            <span className="checkout-summary__item-qty">
                                Qty: {item.quantity}
                            </span>
                        </div>
                        <span className="checkout-summary__item-price">
                            {formatPrice(item.subtotal)}
                        </span>
                    </div>
                ))}
            </div>

            <div className="checkout-summary__divider" />

            {/* Price breakdown */}
            <div className="checkout-summary__lines">
                <div className="checkout-summary__line">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="checkout-summary__line">
                    <span>GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                </div>
                <div className="checkout-summary__line">
                    <span>Shipping</span>
                    <span>
                        {shipping === 0 ? (
                            <span className="checkout-summary__free">FREE</span>
                        ) : (
                            formatPrice(shipping)
                        )}
                    </span>
                </div>
            </div>

            <div className="checkout-summary__divider" />

            <div className="checkout-summary__total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
            </div>

            {/* Delivery ETA */}
            <div className="checkout-summary__delivery">
                <Truck size={16} />
                <span>Estimated delivery within {deliveryTime}</span>
                {isPro && <Crown size={14} className="checkout-summary__pro-icon" />}
            </div>
        </aside>
    );
}
