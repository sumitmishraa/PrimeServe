import { Link } from 'react-router-dom';
import {
    Building2, TrendingUp,
    ShieldCheck, CreditCard, Headphones,
    Heart, Target, Lightbulb, ArrowRight,
    Truck, SprayCan, PenTool, Coffee,
} from 'lucide-react';
import './AboutPage.css';

export function AboutPage() {
    return (
        <div>
            {/* Hero Section */}
            <section className="about-hero">
                <span className="about-hero__badge">
                    <Building2 size={14} /> About PrimeServe
                </span>
                <h1>India's Premier B2B Facility Management Marketplace</h1>
                <p>
                    We simplify procurement for businesses by providing a one-stop platform
                    for housekeeping materials, cleaning chemicals, office stationery, and pantry items
                    all with bulk pricing and flexible credit terms.
                </p>
            </section>

            {/* Stats */}
            <div className="about-stats">
                <div className="about-stat">
                    <span className="about-stat__number">5,000+</span>
                    <span className="about-stat__label">Products Available</span>
                </div>
                <div className="about-stat">
                    <span className="about-stat__number">2,500+</span>
                    <span className="about-stat__label">Business Clients</span>
                </div>
                <div className="about-stat">
                    <span className="about-stat__number">50,000+</span>
                    <span className="about-stat__label">Orders Delivered</span>
                </div>
                <div className="about-stat">
                    <span className="about-stat__number">98%</span>
                    <span className="about-stat__label">Customer Satisfaction</span>
                </div>
            </div>

            {/* Our Story */}
            <section className="about-section">
                <div className="about-story">
                    <div className="about-story__content">
                        <h2>Our Story</h2>
                        <p>
                            PrimeServe was born from a simple observation: procurement teams in India
                            spend countless hours managing multiple vendors, negotiating prices, and
                            tracking deliveries for everyday facility supplies.
                        </p>
                        <p>
                            We built PrimeServe to change that. Our platform brings together verified
                            suppliers, transparent bulk pricing, and streamlined ordering — so facility
                            managers can focus on what matters most: keeping their operations running smoothly.
                        </p>
                        <p>
                            From a small startup serving local businesses, we've grown to become a
                            trusted partner for enterprises across India, delivering quality products
                            with the reliability and credit terms that B2B buyers need.
                        </p>
                    </div>
                    <div className="about-story__visual">
                        <div className="about-story__visual-inner">
                            <div className="about-story__visual-item">
                                <SprayCan size={28} />
                                <span>Cleaning</span>
                            </div>
                            <div className="about-story__visual-item">
                                <PenTool size={28} />
                                <span>Stationery</span>
                            </div>
                            <div className="about-story__visual-item">
                                <Coffee size={28} />
                                <span>Pantry</span>
                            </div>
                            <div className="about-story__visual-item">
                                <Truck size={28} />
                                <span>Delivery</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="about-section" style={{ background: 'var(--neutral-50)' }}>
                <div className="about-section__header">
                    <h2>Why Choose PrimeServe?</h2>
                    <p>Built specifically for the needs of Indian businesses and facility management teams.</p>
                </div>
                <div className="about-benefits">
                    <div className="about-benefit">
                        <div className="about-benefit__icon"><CreditCard size={24} /></div>
                        <h3>Flexible Credit Terms</h3>
                        <p>Enjoy 45–60 day credit terms designed for business procurement cycles. No upfront payments needed.</p>
                    </div>
                    <div className="about-benefit">
                        <div className="about-benefit__icon"><TrendingUp size={24} /></div>
                        <h3>Bulk Pricing Tiers</h3>
                        <p>Automatic volume discounts that increase with your order quantity. The more you buy, the more you save.</p>
                    </div>
                    <div className="about-benefit">
                        <div className="about-benefit__icon"><ShieldCheck size={24} /></div>
                        <h3>Verified Suppliers</h3>
                        <p>Every product on our platform comes from vetted, trusted suppliers with quality guarantees.</p>
                    </div>
                    <div className="about-benefit">
                        <div className="about-benefit__icon"><Headphones size={24} /></div>
                        <h3>Dedicated Support</h3>
                        <p>A dedicated account manager for every business client. Get help with orders, invoicing, and more.</p>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="about-section">
                <div className="about-section__header">
                    <h2>Our Values</h2>
                    <p>The principles that guide everything we do.</p>
                </div>
                <div className="about-values">
                    <div className="about-value">
                        <div className="about-value__icon"><Heart size={24} /></div>
                        <h3>Customer First</h3>
                        <p>Every decision we make starts with how it benefits our customers. Your success is our success.</p>
                    </div>
                    <div className="about-value">
                        <div className="about-value__icon"><Target size={24} /></div>
                        <h3>Reliability</h3>
                        <p>Consistent quality, on-time delivery, and accurate billing. We deliver on our promises, every time.</p>
                    </div>
                    <div className="about-value">
                        <div className="about-value__icon"><Lightbulb size={24} /></div>
                        <h3>Innovation</h3>
                        <p>Continuously improving our platform, adding features, and finding smarter ways to serve businesses.</p>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-section" style={{ paddingBottom: 'var(--space-16)' }}>
                <div className="about-cta">
                    <h2>Ready to Streamline Your Procurement?</h2>
                    <p>Join thousands of businesses saving time and money with PrimeServe.</p>
                    <Link to="/products" className="about-cta__btn">
                        Browse Products <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </div>
    );
}
