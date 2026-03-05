import { useState } from 'react';
import { Heart, ShoppingCart, Star, Package, Check } from 'lucide-react';
import type { Product } from '../../types';
import { useCartStore } from '../../stores/cartStore';
import { formatPrice } from '../../lib/utils';
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const [isFavorite, setIsFavorite] = useState(false);
    const [justAdded, setJustAdded] = useState(false);
    const addItem = useCartStore((s) => s.addItem);

    const bulkTier = product.pricingTiers.find((t) => t.minQty >= 50);
    const isOutOfStock = product.stockStatus === 'out-of-stock';

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isOutOfStock) return;
        addItem(product, product.minOrderQty || 1);
        setJustAdded(true);
        setTimeout(() => setJustAdded(false), 1500);
    };

    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <Star
                    key={i}
                    size={13}
                    className={i <= Math.round(rating) ? '' : ''}
                    style={{
                        fill: i <= Math.round(rating) ? '#FBBF24' : '#E5E7EB',
                        color: i <= Math.round(rating) ? '#FBBF24' : '#E5E7EB',
                    }}
                />
            );
        }
        return stars;
    };

    const stockBadgeClass = `product-card__stock-badge product-card__stock-badge--${product.stockStatus}`;
    const stockLabel =
        product.stockStatus === 'in-stock'
            ? 'In Stock'
            : product.stockStatus === 'low-stock'
                ? `Only ${product.stock} left`
                : 'Out of Stock';

    return (
        <article className="product-card" id={`product-${product.id}`}>
            {/* Image */}
            <div className="product-card__image-wrapper">
                <div className="product-card__image-placeholder">
                    <Package size={48} strokeWidth={1} />
                </div>

                {/* Stock Badge */}
                <span className={stockBadgeClass}>{stockLabel}</span>

                {/* Favorite */}
                <button
                    className={`product-card__favorite${isFavorite ? ' product-card__favorite--active' : ''}`}
                    onClick={(e) => {
                        e.preventDefault();
                        setIsFavorite(!isFavorite);
                    }}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
            </div>

            {/* Body */}
            <div className="product-card__body">
                <span className="product-card__sku">{product.sku}</span>

                <h3 className="product-card__name">{product.name}</h3>

                {/* Rating */}
                <div className="product-card__rating">
                    <div className="product-card__stars">{renderStars(product.rating)}</div>
                    <span className="product-card__review-count">({product.reviewCount})</span>
                </div>

                {/* Price */}
                <div className="product-card__price-section">
                    <span className="product-card__price">
                        {formatPrice(product.price)}
                        <span className="product-card__unit"> / {product.unit}</span>
                    </span>
                    {bulkTier && (
                        <span className="product-card__bulk-indicator">
                            From {formatPrice(bulkTier.price)} for {bulkTier.minQty}+
                        </span>
                    )}
                </div>

                {/* Add to Cart */}
                <button
                    className={`product-card__add-btn${justAdded ? ' product-card__add-btn--added' : ''}`}
                    disabled={isOutOfStock}
                    onClick={handleAddToCart}
                    aria-label={`Add ${product.name} to cart`}
                >
                    {justAdded ? (
                        <>
                            <Check size={16} />
                            Added!
                        </>
                    ) : (
                        <>
                            <ShoppingCart size={16} />
                            {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                        </>
                    )}
                </button>
            </div>
        </article>
    );
}
