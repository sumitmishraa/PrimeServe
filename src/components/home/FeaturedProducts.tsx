import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingCart, Package, ArrowRight, Check } from 'lucide-react';
import { Button, Badge, Container } from '../ui';
import { useCartStore } from '../../stores/cartStore';
import './FeaturedProducts.css';

const dummyProducts = [
    { id: '1', name: 'Premium Microfiber Mop Set', sku: 'HK-MOP-001', price: 749, comparePrice: 999, bulkPrice: 599, bulkMinQty: 50, stock: 'in-stock' as const },
    { id: '2', name: 'Industrial Floor Cleaner 5L', sku: 'CC-FLR-012', price: 450, comparePrice: 550, bulkPrice: 380, bulkMinQty: 20, stock: 'in-stock' as const },
    { id: '3', name: 'A4 Copier Paper 500 Sheets', sku: 'ST-PPR-001', price: 299, comparePrice: 350, bulkPrice: 249, bulkMinQty: 100, stock: 'low-stock' as const },
    { id: '4', name: 'Instant Coffee Premix 1kg', sku: 'PT-COF-003', price: 599, comparePrice: 750, bulkPrice: 499, bulkMinQty: 25, stock: 'in-stock' as const },
    { id: '5', name: 'Latex Disposable Gloves Box (100)', sku: 'HK-GLV-005', price: 389, comparePrice: 450, bulkPrice: 329, bulkMinQty: 50, stock: 'in-stock' as const },
    { id: '6', name: 'Glass Cleaner Spray 500ml', sku: 'CC-GLS-008', price: 189, comparePrice: 220, bulkPrice: 159, bulkMinQty: 30, stock: 'in-stock' as const },
    { id: '7', name: 'Executive Ball Pen (Pack of 50)', sku: 'ST-PEN-022', price: 225, comparePrice: 300, bulkPrice: 179, bulkMinQty: 100, stock: 'in-stock' as const },
    { id: '8', name: 'Paper Cups 200ml (Pack of 100)', sku: 'PT-CUP-010', price: 149, comparePrice: 199, bulkPrice: 119, bulkMinQty: 50, stock: 'low-stock' as const },
];

function formatPrice(paise: number): string {
    return `₹${paise.toLocaleString('en-IN')}`;
}

function StockBadge({ status }: { status: 'in-stock' | 'low-stock' | 'out-of-stock' }) {
    const variantMap = {
        'in-stock': 'success' as const,
        'low-stock': 'warning' as const,
        'out-of-stock': 'error' as const,
    };
    const labelMap = {
        'in-stock': 'In Stock',
        'low-stock': 'Low Stock',
        'out-of-stock': 'Out of Stock',
    };
    return <Badge variant={variantMap[status]}>{labelMap[status]}</Badge>;
}

export function FeaturedProducts() {
    const navigate = useNavigate();
    const addItem = useCartStore((s) => s.addItem);
    const [addedId, setAddedId] = useState<string | null>(null);

    const handleAddToCart = (product: typeof dummyProducts[0]) => {
        addItem(
            {
                id: product.id,
                name: product.name,
                slug: product.id,
                sku: product.sku,
                description: product.name,
                shortDescription: product.name,
                categoryId: '',
                categoryName: '',
                brandId: '',
                brandName: '',
                price: product.price * 100,
                pricingTiers: [],
                images: [],
                stock: 100,
                stockStatus: product.stock,
                unit: 'piece',
                minOrderQty: 1,
                isFeatured: true,
                rating: 0,
                reviewCount: 0,
                tags: [],
            },
            1
        );
        setAddedId(product.id);
        setTimeout(() => setAddedId(null), 1500);
    };

    return (
        <section className="featured" aria-label="Featured products">
            <Container maxWidth="2xl">
                <div className="featured__header animate-fade-in-up">
                    <div className="featured__header-text">
                        <span className="featured__overline">Trending Now</span>
                        <h2 className="featured__title">Top-Rated Facility Essentials</h2>
                        <p className='featured__subtitle'>
                            Discover our most re-ordered supplies. Buy in bulk to unlock deep discounts and ensure consistent quality across all your branches.
                        </p>
                    </div>
                    <Button variant="secondary" size="sm" icon={<ArrowRight />} iconPosition="right" onClick={() => navigate('/products')}>
                        View All Products
                    </Button>
                </div>

                <div className="featured__scroll">
                    {dummyProducts.map((product) => (
                        <article key={product.id} className="product-card">
                            <div className="product-card__image">
                                <div className="product-card__image-placeholder">
                                    <Package />
                                </div>
                                <div className="product-card__stock-badge">
                                    <StockBadge status={product.stock} />
                                </div>
                                <button
                                    className="product-card__favorite"
                                    aria-label={`Add ${product.name} to favorites`}
                                >
                                    <Heart />
                                </button>
                            </div>

                            <div className="product-card__content">
                                <h3 className="product-card__name">{product.name}</h3>
                                <p className="product-card__sku">{product.sku}</p>

                                <div className="product-card__pricing">
                                    <span className="product-card__price">{formatPrice(product.price)}</span>
                                    <span className="product-card__compare-price">{formatPrice(product.comparePrice)}</span>
                                </div>

                                <p className="product-card__bulk-indicator">
                                    From {formatPrice(product.bulkPrice)} for {product.bulkMinQty}+
                                </p>

                                <Button
                                    variant="teal"
                                    size="sm"
                                    fullWidth
                                    icon={addedId === product.id ? <Check /> : <ShoppingCart />}
                                    className="product-card__action"
                                    onClick={() => handleAddToCart(product)}
                                >
                                    {addedId === product.id ? 'Added!' : 'Add to Cart'}
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
