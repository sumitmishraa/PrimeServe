// ════════════════════════════════════════════════════════════
//   PrimeServe — Cart Page
//   Full shopping cart with items table + summary sidebar
// ════════════════════════════════════════════════════════════

import { Link } from 'react-router-dom';
import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    ArrowRight,
    AlertTriangle,
    Truck,
    ShieldCheck,
    Package,
} from 'lucide-react';
import {
    useCartStore,
    selectSubtotal,
    selectBulkDiscount,
    selectGst,
    selectShipping,
    selectTotal,
    selectItemCount,
} from '../stores/cartStore';
import { formatPrice, formatDeliveryDateRange } from '../lib/utils';
import './CartPage.css';

// ── Empty Cart State ─────────────────────────────────────

function EmptyCart() {
    return (
        <div className="cart-empty">
            <div className="cart-empty__icon">
                <ShoppingBag size={64} strokeWidth={1.2} />
            </div>
            <h2 className="cart-empty__title">Your cart is empty</h2>
            <p className="cart-empty__text">
                Looks like you haven't added any products yet. Browse our catalog
                to find everything your facility needs.
            </p>
            <Link to="/products" className="btn btn-primary btn-lg cart-empty__cta">
                Browse Products
                <ArrowRight size={18} />
            </Link>
        </div>
    );
}

// ── Cart Item Row ────────────────────────────────────────

interface CartItemRowProps {
    item: {
        productId: string;
        product: {
            id: string;
            name: string;
            slug: string;
            sku: string;
            images: string[];
            stock: number;
            unit: string;
            minOrderQty: number;
        };
        quantity: number;
        unitPrice: number;
        subtotal: number;
    };
}

function CartItemRow({ item }: CartItemRowProps) {
    const updateQuantity = useCartStore((s) => s.updateQuantity);
    const removeItem = useCartStore((s) => s.removeItem);

    const isOverStock = item.quantity > item.product.stock;
    const isAtMin = item.quantity <= item.product.minOrderQty;

    return (
        <div className="cart-item" role="row">
            {/* Product image + info */}
            <div className="cart-item__product" role="cell">
                <Link
                    to={`/product/${item.product.slug}`}
                    className="cart-item__image-link"
                >
                    <div className="cart-item__image">
                        <img
                            src={item.product.images[0] || '/images/placeholder.jpg'}
                            alt={item.product.name}
                            loading="lazy"
                        />
                    </div>
                </Link>
                <div className="cart-item__info">
                    <Link
                        to={`/product/${item.product.slug}`}
                        className="cart-item__name"
                    >
                        {item.product.name}
                    </Link>
                    <span className="cart-item__sku">SKU: {item.product.sku}</span>
                    {isOverStock && (
                        <span className="cart-item__stock-warn">
                            <AlertTriangle size={14} />
                            Only {item.product.stock} in stock
                        </span>
                    )}
                </div>
            </div>

            {/* Unit price */}
            <div className="cart-item__price" role="cell" data-label="Price">
                <span className="cart-item__cell-label">Price</span>
                {formatPrice(item.unitPrice)}
                <span className="cart-item__unit">/{item.product.unit}</span>
            </div>

            {/* Quantity controls */}
            <div className="cart-item__quantity" role="cell" data-label="Quantity">
                <span className="cart-item__cell-label">Qty</span>
                <div className="cart-item__qty-controls">
                    <button
                        className="cart-item__qty-btn"
                        onClick={() =>
                            updateQuantity(item.productId, item.quantity - 1)
                        }
                        disabled={isAtMin}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                    >
                        <Minus size={16} />
                    </button>
                    <input
                        type="number"
                        className="cart-item__qty-input"
                        value={item.quantity}
                        min={item.product.minOrderQty}
                        onChange={(e) => {
                            const val = parseInt(e.target.value, 10);
                            if (!isNaN(val) && val >= 0) {
                                updateQuantity(item.productId, val);
                            }
                        }}
                        aria-label={`Quantity of ${item.product.name}`}
                    />
                    <button
                        className="cart-item__qty-btn"
                        onClick={() =>
                            updateQuantity(item.productId, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.product.name}`}
                    >
                        <Plus size={16} />
                    </button>
                </div>
            </div>

            {/* Line subtotal */}
            <div className="cart-item__subtotal" role="cell" data-label="Subtotal">
                <span className="cart-item__cell-label">Subtotal</span>
                {formatPrice(item.subtotal)}
            </div>

            {/* Remove */}
            <div className="cart-item__remove" role="cell">
                <button
                    className="cart-item__remove-btn"
                    onClick={() => removeItem(item.productId)}
                    aria-label={`Remove ${item.product.name} from cart`}
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}

// ── Cart Summary Sidebar ─────────────────────────────────

function CartSummary() {
    const subtotal = useCartStore(selectSubtotal);
    const bulkDiscount = useCartStore(selectBulkDiscount);
    const gst = useCartStore(selectGst);
    const shipping = useCartStore(selectShipping);
    const total = useCartStore(selectTotal);

    const deliveryRange = formatDeliveryDateRange(3, 7);

    return (
        <aside className="cart-summary glass" aria-label="Order summary">
            <h3 className="cart-summary__title">Order Summary</h3>

            <div className="cart-summary__lines">
                <div className="cart-summary__line">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>

                {bulkDiscount > 0 && (
                    <div className="cart-summary__line cart-summary__line--discount">
                        <span>Bulk Discount</span>
                        <span>−{formatPrice(bulkDiscount)}</span>
                    </div>
                )}

                <div className="cart-summary__line">
                    <span>Estimated GST (18%)</span>
                    <span>{formatPrice(gst)}</span>
                </div>

                <div className="cart-summary__line">
                    <span>Shipping</span>
                    <span>
                        {shipping === 0 ? (
                            <span className="cart-summary__free">FREE</span>
                        ) : (
                            formatPrice(shipping)
                        )}
                    </span>
                </div>

                {shipping > 0 && (
                    <p className="cart-summary__shipping-hint">
                        Free shipping on orders above ₹2,000
                    </p>
                )}
            </div>

            <div className="cart-summary__divider" />

            <div className="cart-summary__total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
            </div>

            <div className="cart-summary__delivery">
                <Truck size={16} />
                <span>Estimated delivery: {deliveryRange}</span>
            </div>

            <Link to="/checkout" className="btn btn-primary btn-lg cart-summary__checkout">
                Proceed to Checkout
                <ArrowRight size={18} />
            </Link>

            <div className="cart-summary__badges">
                <div className="cart-summary__badge">
                    <ShieldCheck size={16} />
                    <span>Secure Checkout</span>
                </div>
                <div className="cart-summary__badge">
                    <Package size={16} />
                    <span>Easy Returns</span>
                </div>
            </div>
        </aside>
    );
}

// ── Main Cart Page ───────────────────────────────────────

export function CartPage() {
    const items = useCartStore((s) => s.items);
    const clearCart = useCartStore((s) => s.clearCart);
    const itemCount = useCartStore(selectItemCount);

    if (items.length === 0) {
        return (
            <main className="cart-page">
                <div className="cart-page__container">
                    <EmptyCart />
                </div>
            </main>
        );
    }

    return (
        <main className="cart-page">
            <div className="cart-page__container">
                {/* Header */}
                <div className="cart-page__header">
                    <h1 className="cart-page__title">
                        Shopping Cart
                        <span className="cart-page__count">
                            ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                        </span>
                    </h1>
                    <button
                        className="cart-page__clear"
                        onClick={clearCart}
                        aria-label="Clear all items from cart"
                    >
                        <Trash2 size={16} />
                        Clear Cart
                    </button>
                </div>

                <div className="cart-page__content">
                    {/* Items Table */}
                    <section className="cart-items" role="table" aria-label="Cart items">
                        {/* Table header (desktop) */}
                        <div className="cart-items__header" role="row">
                            <div role="columnheader">Product</div>
                            <div role="columnheader">Price</div>
                            <div role="columnheader">Quantity</div>
                            <div role="columnheader">Subtotal</div>
                            <div role="columnheader" aria-label="Actions" />
                        </div>

                        {/* Rows */}
                        {items.map((item) => (
                            <CartItemRow key={item.productId} item={item} />
                        ))}
                    </section>

                    {/* Summary */}
                    <CartSummary />
                </div>

                {/* Continue shopping link */}
                <div className="cart-page__continue">
                    <Link to="/products" className="cart-page__continue-link">
                        ← Continue Shopping
                    </Link>
                </div>
            </div>
        </main>
    );
}
