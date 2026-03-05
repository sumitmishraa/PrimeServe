import { useNavigate } from 'react-router-dom';
import { Zap, ArrowRight, Check, TrendingDown, CreditCard, Truck, UserCheck, Lock, Gift } from 'lucide-react';
import { Container } from '../ui';
import './ProPlanTeaser.css';

const proFeatures = [
    {
        icon: TrendingDown,
        text: (
            <>
                <span className="pro-teaser__feature-highlight">Extra 5% off</span> on every product
            </>
        ),
    },
    {
        icon: Truck,
        text: (
            <>
                <span className="pro-teaser__feature-highlight">Priority delivery</span>-under 24 hours
            </>
        ),
    },
    {
        icon: CreditCard,
        text: (
            <>
                <span className="pro-teaser__feature-highlight">Extended 60-Day </span> Credit Line
            </>
        ),
    },
    {
        icon: Lock,
        text: (
            <>
                <span className="pro-teaser__feature-highlight">12-Month </span> Price Guarantee
            </>
        ),
    },
    {
        icon: UserCheck,
        text: (
            <>
                <span className="pro-teaser__feature-highlight">Dedicated</span> account manager
            </>
        ),
    },
    {
        icon: Gift,
        text: (
            <>
                <span className="pro-teaser__feature-highlight">Easy</span> Multi-Branch Approvals
            </>
        ),
    },
];

export function ProPlanTeaser() {
    const navigate = useNavigate();

    return (
        <section className="pro-teaser" aria-label="Pro plan">
            <Container maxWidth="2xl">
                <div className="pro-teaser__container">
                    {/* ── Left content ──────────────────── */}
                    <div className="pro-teaser__content animate-fade-in-up">
                        <div className="pro-teaser__badge">
                            <Zap />
                            PRIMESERVE PRO PLAN
                        </div>

                        <h2 className="pro-teaser__title">
                            Lock-in Your
                            <span className="pro-teaser__title-accent"> Prices</span>
                            <br />
                            Maximize Your
                            <span className="pro-teaser__title-accent"> Savings</span>
                        </h2>

                        <p className="pro-teaser__description">
                            Get VIP delivery, extended credit, and an extra discount on every single order. Designed specifically for growing restaurants, hotels, and multi-branch businesses.                        </p>

                        <div className="pro-teaser__price">
                            <span className="pro-teaser__price-amount">₹2,999</span>
                            <span className="pro-teaser__price-period">/ month</span>
                        </div>

                        <div className="pro-teaser__ctas">
                            <button className="pro-teaser__cta-primary" onClick={() => navigate('/pro')}>
                                <Zap />
                                Upgrade to Pro
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* ── Right — Features ──────────────── */}
                    <div className="pro-teaser__features animate-fade-in-up delay-2">
                        <h3 className="pro-teaser__features-title">Everything You Get with PrimeServe Pro</h3>
                        <div className="pro-teaser__feature-list">
                            {proFeatures.map((feature, index) => {
                                const Icon = feature.icon;
                                return (
                                    <div key={index} className="pro-teaser__feature-item">
                                        <div className="pro-teaser__feature-icon">
                                            <Icon />
                                        </div>
                                        <span className="pro-teaser__feature-text">{feature.text}</span>
                                        <Check
                                            size={16}
                                            style={{ marginLeft: 'auto', color: 'var(--color-teal-200)', flexShrink: 0 }}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}
