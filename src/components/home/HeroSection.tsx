import { useNavigate } from 'react-router-dom';
import { ArrowRight, Shield, Headphones, TrendingUp, Package, Sparkles, Building2, Truck, CreditCard, ClipboardList } from 'lucide-react';
import { Button, Container } from '../ui';
import './HeroSection.css';

export function HeroSection() {
    const navigate = useNavigate();

    return (
        <section className="hero" aria-label="Hero banner">
            <Container maxWidth="2xl">
                <div className="hero__container">
                    {/* ── Content ────────────────────────── */}
                    <div className="hero__content animate-fade-in-up">
                        <span className="hero__overline">
                            <span className="hero__overline-dot" />
                            INDIA'S #1 B2B FACILITY SUPPLIES
                        </span>

                        <h1 className="hero__title">
                            Stop Managing{' '}
                            <span className="hero__title-accent">Vendors</span>
                            <br />
                            Start Managing Your
                            <span className="hero__title-accent"> Margin</span>
                        </h1>

                        <p className="hero__subtitle">
                            Replace 12 chaotic vendors with one transparent platform. Source professional-grade housekeeping, cleaning, and pantry supplies at bulk prices with 45-day credit and 100% GST compliance.
                        </p>

                        <div className="hero__ctas">
                            <Button size="lg" icon={<ArrowRight />} iconPosition="right" onClick={() => navigate('/products')}>
                                Browse Products
                            </Button>
                            <button className="hero__cta-secondary" onClick={() => navigate('/pro')}>
                                <Sparkles size={16} style={{ marginRight: 8, display: 'inline' }} />
                                Unlock Pro Benefits
                            </button>
                        </div>

                        <div className="hero__badges">
                            <div className="hero__badge animate-fade-in-up delay-1">
                                <span className="hero__badge-icon"><CreditCard /></span>
                                45-Day Credit
                            </div>
                            <div className="hero__badge animate-fade-in-up delay-2">
                                <span className="hero__badge-icon"><Headphones /></span>
                                24/7 Support
                            </div>
                            <div className="hero__badge animate-fade-in-up delay-3">
                                <span className="hero__badge-icon"><TrendingUp /></span>
                                Bulk Discounts
                            </div>
                        </div>
                    </div>

                    {/* ── Visual ─────────────────────────── */}
                    <div className="hero__visual animate-fade-in-up delay-2">
                        <div className="hero__illustration">
                            {/* Icon grid as abstract visual */}
                            <div className="hero__icon-grid">
                                <div className="hero__icon-cell"><Package /></div>
                                <div className="hero__icon-cell"><Building2 /></div>
                                <div className="hero__icon-cell"><Sparkles /></div>
                                <div className="hero__icon-cell"><Truck /></div>
                                <div className="hero__icon-cell"><Shield /></div>
                                <div className="hero__icon-cell"><ClipboardList /></div>
                                <div className="hero__icon-cell"><CreditCard /></div>
                                <div className="hero__icon-cell"><Headphones /></div>
                                <div className="hero__icon-cell"><TrendingUp /></div>
                            </div>

                            {/* Floating stat cards */}
                            <div className="hero__stat-card hero__stat-card--1">
                                <div className="hero__stat-number">500+</div>
                                <div className="hero__stat-label">Products Available</div>
                            </div>
                            <div className="hero__stat-card hero__stat-card--2">
                                <div className="hero__stat-number">45 Day</div>
                                <div className="hero__stat-label">Credit Terms</div>
                            </div>
                            <div className="hero__stat-card hero__stat-card--3">
                                <div className="hero__stat-number">98%</div>
                                <div className="hero__stat-label">On-time Delivery</div>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
