import { useState } from 'react';
import {
    Crown, Check, X as XIcon, ChevronDown,
    TrendingUp, Truck, CreditCard, Headphones,
    FileText, Sparkles,
} from 'lucide-react';
import './ProPlanPage.css';

interface FaqItem {
    question: string;
    answer: string;
}

const FAQS: FaqItem[] = [
    {
        question: 'Can I switch plans after subscribing?',
        answer: 'Yes, you can upgrade or downgrade your plan at any time. If you upgrade, the difference will be prorated. If you downgrade, the new rate applies at next renewal.',
    },
    {
        question: 'What payment methods are accepted?',
        answer: 'We accept all major credit/debit cards, UPI, net banking, and wallet payments through Razorpay. For annual plans, bank transfer is also available.',
    },
    {
        question: 'Is there a free trial?',
        answer: 'Yes! New Pro members get a 7-day free trial with full access to all Pro features. No credit card required to start.',
    },
    {
        question: 'What happens if I cancel?',
        answer: 'You retain Pro access until the end of your current billing period. After that, your account reverts to the Free plan. No penalty or cancellation fees.',
    },
    {
        question: 'Do Pro discounts stack with bulk pricing?',
        answer: 'Yes! Pro members get additional discounts on top of bulk pricing tiers. This means maximum savings on every order.',
    },
];

const PLANS = [
    {
        name: 'Monthly',
        price: '₹2,999',
        period: '/month',
        savings: '',
        features: [
            '5-10% additional discount on all orders',
            'Extended 60-day credit terms',
            'Dedicated account manager',
            'Free delivery on all orders',
            'Custom invoicing & reports',
        ],
        recommended: false,
    },
    {
        name: 'Annual',
        price: '₹24,999',
        period: '/year',
        savings: 'Save ₹10,989 (30% off)',
        features: [
            '5-10% additional discount on all orders',
            'Extended 60-day credit terms',
            'Dedicated account manager',
            'Free delivery on all orders',
            'Custom invoicing & reports',
        ],
        recommended: true,
    },
];

const COMPARISON = [
    { feature: 'Bulk pricing discounts', free: false, pro: true },
    { feature: 'Additional Pro discount (5-10%)', free: false, pro: true },
    { feature: 'Credit terms', free: '45 days', pro: '60 days' },
    { feature: 'Delivery fee', free: 'Orders ₹2,000+', pro: 'Free (all orders)' },
    { feature: 'Dedicated account manager', free: false, pro: true },
    { feature: 'Priority support', free: false, pro: true },
    { feature: 'Custom invoicing & reports', free: false, pro: true },
];

const BENEFITS = [
    {
        icon: <TrendingUp size={24} />,
        title: '5-10% Extra Discount',
        desc: 'On top of bulk pricing — the more you order, the more you save.',
    },
    {
        icon: <CreditCard size={24} />,
        title: '60-Day Credit Terms',
        desc: 'Extended payment cycles designed for business procurement.',
    },
    {
        icon: <Truck size={24} />,
        title: 'Free Delivery Always',
        desc: 'No minimum order value — every order ships free.',
    },
    {
        icon: <Headphones size={24} />,
        title: 'Dedicated Account Manager',
        desc: 'Get priority support with a dedicated contact person.',
    },
    {
        icon: <FileText size={24} />,
        title: 'Custom Invoicing',
        desc: 'Detailed invoices and reports tailored to your business.',
    },
    {
        icon: <Sparkles size={24} />,
        title: 'Early Access',
        desc: 'Be the first to try new products and features on PrimeServe.',
    },
];

export function ProPlanPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div>
            {/* Hero */}
            <section className="pro-hero">
                <span className="pro-hero__badge">
                    <Crown size={14} /> PrimeServe Pro
                </span>
                <h1>Unlock Maximum Business Savings</h1>
                <p>
                    Get exclusive discounts, extended credit terms, dedicated support,
                    and free delivery with PrimeServe Pro.
                </p>
            </section>

            {/* Benefits Grid */}
            <section className="pro-section">
                <div className="pro-section__header">
                    <h2>Why Go Pro?</h2>
                    <p>Everything you get with a PrimeServe Pro membership.</p>
                </div>
                <div className="pro-benefits">
                    {BENEFITS.map((b) => (
                        <div key={b.title} className="pro-benefit-card">
                            <div className="pro-benefit-card__icon">{b.icon}</div>
                            <h3>{b.title}</h3>
                            <p>{b.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="pro-section pro-section--tinted">
                <div className="pro-section__header">
                    <h2>Choose Your Plan</h2>
                    <p>Same great features. Pick the billing cycle that works for you.</p>
                </div>
                <div className="pro-pricing__grid">
                    {PLANS.map((plan) => (
                        <div key={plan.name} className={`pro-plan-card${plan.recommended ? ' pro-plan-card--recommended' : ''}`}>
                            {plan.recommended && <span className="pro-plan-card__badge">Best Value</span>}
                            <p className="pro-plan-card__name">{plan.name}</p>
                            <div className="pro-plan-card__price">
                                <span className="pro-plan-card__amount">{plan.price}</span>
                                <span className="pro-plan-card__period">{plan.period}</span>
                            </div>
                            {plan.savings && <p className="pro-plan-card__savings">{plan.savings}</p>}
                            {!plan.savings && <p className="pro-plan-card__savings" style={{ visibility: 'hidden' }}>—</p>}
                            <ul className="pro-plan-card__features">
                                {plan.features.map((f) => (
                                    <li key={f}><Check size={16} /> {f}</li>
                                ))}
                            </ul>
                            <button className={`pro-plan-card__cta ${plan.recommended ? 'pro-plan-card__cta--primary' : 'pro-plan-card__cta--secondary'}`}>
                                {plan.recommended ? 'Get Started' : 'Choose Plan'}
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Comparison Table */}
            <section className="pro-section">
                <div className="pro-section__header">
                    <h2>Free vs Pro Plan</h2>
                    <p>See exactly what you unlock when you upgrade.</p>
                </div>
                <div className="pro-comparison-wrap">
                    <table className="pro-comparison">
                        <thead>
                            <tr>
                                <th>Feature</th>
                                <th>Free</th>
                                <th className="pro-comparison__pro-col">Pro <Crown size={14} /></th>
                            </tr>
                        </thead>
                        <tbody>
                            {COMPARISON.map((row) => (
                                <tr key={row.feature}>
                                    <td>{row.feature}</td>
                                    <td>
                                        {row.free === true ? <Check size={18} className="pro-comparison__check" /> :
                                            row.free === false ? <XIcon size={18} className="pro-comparison__cross" /> :
                                                row.free}
                                    </td>
                                    <td>
                                        {row.pro === true ? <Check size={18} className="pro-comparison__check" /> :
                                            row.pro === false ? <XIcon size={18} className="pro-comparison__cross" /> :
                                                <strong style={{ color: 'var(--color-teal)' }}>{row.pro}</strong>}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* FAQ */}
            <section className="pro-section pro-section--tinted">
                <div className="pro-section__header">
                    <h2>Frequently Asked Questions</h2>
                    <p>Everything you need to know about PrimeServe Pro.</p>
                </div>
                <div className="pro-faq">
                    {FAQS.map((faq, i) => (
                        <div key={i} className="pro-faq-item">
                            <button
                                className={`pro-faq-item__trigger${openFaq === i ? ' pro-faq-item__trigger--open' : ''}`}
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                aria-expanded={openFaq === i}
                            >
                                {faq.question}
                                <ChevronDown size={18} />
                            </button>
                            {openFaq === i && (
                                <div className="pro-faq-item__answer">{faq.answer}</div>
                            )}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
