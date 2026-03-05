import { useState } from 'react';
import {
    Briefcase, Users, Rocket, Heart,
    GraduationCap, Coffee, Palmtree, Laptop,
    Gift, Clock, TrendingUp, Globe,
    Search, Bell,
} from 'lucide-react';
import './CareersPage.css';

export function CareersPage() {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
        }
    };

    return (
        <div>
            {/* Hero */}
            <section className="careers-hero">
                <span className="careers-hero__badge">
                    <Briefcase size={14} /> Careers at PrimeServe
                </span>
                <h1>We're Hiring Soon!</h1>
                <p>
                    We're building India's leading B2B facility management marketplace.
                    Join our growing team and help transform how businesses procure supplies.
                </p>
            </section>

            {/* Culture */}
            <section className="careers-section">
                <div className="careers-section__header">
                    <h2>Our Culture</h2>
                    <p>What makes PrimeServe a great place to work.</p>
                </div>
                <div className="careers-culture">
                    <div className="careers-culture-card">
                        <div className="careers-culture-card__icon"><Rocket size={24} /></div>
                        <h3>Move Fast & Build</h3>
                        <p>We believe in shipping quickly, learning from real users, and iterating to deliver the best experience for India's businesses.</p>
                    </div>
                    <div className="careers-culture-card">
                        <div className="careers-culture-card__icon"><Users size={24} /></div>
                        <h3>Collaborate & Grow</h3>
                        <p>Small teams, big ownership. Everyone's voice matters. We grow together, mentor each other, and celebrate wins as a team.</p>
                    </div>
                    <div className="careers-culture-card">
                        <div className="careers-culture-card__icon"><Heart size={24} /></div>
                        <h3>Customer Obsessed</h3>
                        <p>Every feature, every line of code, every support ticket — we start with what's best for our customers and work backwards.</p>
                    </div>
                </div>
            </section>

            {/* Perks & Benefits */}
            <section className="careers-section" style={{ background: 'var(--neutral-50)' }}>
                <div className="careers-section__header">
                    <h2>Perks & Benefits</h2>
                    <p>We take care of our team so they can do their best work.</p>
                </div>
                <div className="careers-perks">
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><Laptop size={18} /></div>
                        <div>
                            <h4>Remote Friendly</h4>
                            <p>Flexible work-from-home with occasional team meetups.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><GraduationCap size={18} /></div>
                        <div>
                            <h4>Learning Budget</h4>
                            <p>₹50K annual learning budget for courses, books, and conferences.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><Coffee size={18} /></div>
                        <div>
                            <h4>Fully Stocked Pantry</h4>
                            <p>We use our own products! Free snacks, tea, and coffee.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><Palmtree size={18} /></div>
                        <div>
                            <h4>Generous PTO</h4>
                            <p>28 paid leave days + public holidays. Mental health days included.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><Gift size={18} /></div>
                        <div>
                            <h4>Equity & Stock</h4>
                            <p>ESOPs for all full-time employees. Grow with us.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><Clock size={18} /></div>
                        <div>
                            <h4>Flexible Hours</h4>
                            <p>Core hours 11am–4pm. Flex the rest around your life.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><TrendingUp size={18} /></div>
                        <div>
                            <h4>Health Insurance</h4>
                            <p>Comprehensive coverage for you and your family.</p>
                        </div>
                    </div>
                    <div className="careers-perk">
                        <div className="careers-perk__icon"><Globe size={18} /></div>
                        <div>
                            <h4>Team Retreats</h4>
                            <p>Annual team offsite to bond, strategize, and recharge.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="careers-section">
                <div className="careers-section__header">
                    <h2>Open Positions</h2>
                    <p>Explore opportunities to join PrimeServe.</p>
                </div>
                <div className="careers-positions-empty">
                    <Search size={48} className="careers-positions-empty__icon" />
                    <h3>Coming Soon</h3>
                    <p>
                        We're preparing exciting roles across Engineering, Product, Design, and Operations.
                        Subscribe below to be the first to know when positions open.
                    </p>

                    {subscribed ? (
                        <p style={{ color: 'var(--color-success)', fontWeight: 600, fontSize: 'var(--text-body-sm)' }}>
                            <Bell size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                            You're subscribed! We'll notify you when roles open up.
                        </p>
                    ) : (
                        <form className="careers-newsletter" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                className="careers-newsletter__input"
                                placeholder="your@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="careers-newsletter__btn">
                                Notify Me
                            </button>
                        </form>
                    )}
                </div>
            </section>
        </div>
    );
}
