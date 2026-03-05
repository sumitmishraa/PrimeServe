import { CreditCard, TrendingDown, Truck, UserCheck } from 'lucide-react';
import { Container } from '../ui';
import './BenefitsSection.css';

const benefits = [
    {
        icon: CreditCard,
        title: 'Flexible Payment',
        description: 'Get 45–60 day credit terms on all orders. Pay after delivery no upfront costs.',
    },
    {
        icon: TrendingDown,
        title: 'Bulk Discounts',
        description: 'Enjoy transparent tiered pricing. The more you buy, the more you save up to 25% off.',
    },
    {
        icon: Truck,
        title: 'Fast Delivery',
        description: 'Free delivery on orders above ₹5,000. Express and same-day options available.',
    },
    {
        icon: UserCheck,
        title: 'Dedicated Account Manager',
        description: 'Pro plan members get a personal account manager for custom orders and priority support.',
    },
];

export function BenefitsSection() {
    return (
        <section className="benefits" aria-label="Key benefits">
            <Container maxWidth="2xl">
                <div className="benefits__header animate-fade-in-up">
                    <span className="benefits__overline">WHY CHOOSE PRIMESERVE</span>
                    <h2 className="benefits__title"> Smart, Simple, and Stress-Free Buying</h2>
                    <p className="benefits__subtitle">
                        Stop overpaying and wasting time calling multiple vendors. We make ordering facility supplies easy, transparent, and affordable saving Indian businesses up to ₹8 lakhs every year.
                    </p>
                </div>

                <div className="benefits__grid">
                    {benefits.map((benefit, index) => {
                        const Icon = benefit.icon;
                        return (
                            <div
                                key={benefit.title}
                                className={`benefit-card animate-fade-in-up delay-${index + 1}`}
                            >
                                <div className="benefit-card__icon">
                                    <Icon />
                                </div>
                                <h3 className="benefit-card__title">{benefit.title}</h3>
                                <p className="benefit-card__description">{benefit.description}</p>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
