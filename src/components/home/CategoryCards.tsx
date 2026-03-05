import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, FlaskConical, PenTool, Coffee } from 'lucide-react';
import { Container } from '../ui';
import './CategoryCards.css';

const categories = [
    {
        id: '1',
        name: 'Housekeeping Materials',
        slug: 'housekeeping',
        itemCount: 120,
        description: 'Mops, brooms, dustpans, trash bags, gloves & more',
        icon: Sparkles,
        gradient: 'linear-gradient(135deg, #E6F7F8 0%, #B3E8EB 100%)',
        image: '/images/categories/housekeeping.png',
    },
    {
        id: '2',
        name: 'Cleaning Chemicals',
        slug: 'cleaning-chemicals',
        itemCount: 95,
        description: 'Floor cleaners, disinfectants, hand wash & more',
        icon: FlaskConical,
        gradient: 'linear-gradient(135deg, #EBF0F7 0%, #C9D6E8 100%)',
        image: '/images/categories/cleaning-chemicals.png',
    },
    {
        id: '3',
        name: 'Office Stationery',
        slug: 'stationery',
        itemCount: 150,
        description: 'Pens, notebooks, staplers, markers & more',
        icon: PenTool,
        gradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
        image: '/images/categories/stationery.jpg',
    },
    {
        id: '4',
        name: 'Pantry Items',
        slug: 'pantry',
        itemCount: 85,
        description: 'Tea, coffee, sugar, disposable cups & more',
        icon: Coffee,
        gradient: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)',
        image: '/images/categories/pantry.png',
    },
];

export function CategoryCards() {
    return (
        <section className="categories" aria-label="Product categories">
            <Container maxWidth="2xl">
                <div className="categories__header animate-fade-in-up">
                    <span className="categories__overline">Shop by Category</span>
                    <h2 className="categories__title">Everything Your Facility Needs Under One Roof</h2>
                    <p className="categories__subtitle">
                        From industrial-grade cleaning chemicals to daily pantry essentials, browse our curated catalog of vetted, high-quality B2B supplies.
                    </p>
                </div>

                <div className="categories__grid">
                    {categories.map((cat, index) => {
                        const Icon = cat.icon;
                        return (
                            <Link
                                key={cat.id}
                                to={`/products?category=${cat.slug}`}
                                className={`category-card animate-fade-in-up delay-${index + 1}`}
                                aria-label={`Browse ${cat.name}`}
                            >
                                <div className="category-card__image-wrapper">
                                    {cat.image ? (
                                        <>
                                            <img
                                                src={cat.image}
                                                alt={cat.name}
                                                className="category-card__image"
                                            />
                                            <div className="category-card__overlay" />
                                        </>
                                    ) : (
                                        <div
                                            className="category-card__icon-display"
                                            style={{ background: cat.gradient }}
                                        >
                                            <Icon />
                                        </div>
                                    )}
                                </div>
                                <div className="category-card__content">
                                    <h3 className="category-card__title">{cat.name}</h3>
                                    <p className="category-card__count">{cat.itemCount}+ Products</p>
                                    <span className="category-card__link">
                                        Explore <ArrowRight />
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
