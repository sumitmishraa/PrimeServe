import { Link } from 'react-router-dom';
import {
    Facebook,
    Twitter,
    Instagram,
    Linkedin,
    ChevronRight,
    ShieldCheck,
    Truck,
    CreditCard,
    Mail,
    Phone,
    HelpCircle,
} from 'lucide-react';
import './Footer.css';

const QUICK_LINKS = [
    { label: 'My Account', path: '/my-account' },
    { label: 'My Orders', path: '/my-orders' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Pro Plan Features', path: '/pro' },
    { label: 'Careers', path: '/careers' },
];

const CATEGORY_LINKS = [
    { label: 'Housekeeping Materials', path: '/products?category=housekeeping' },
    { label: 'Cleaning Chemicals', path: '/products?category=cleaning-chemicals' },
    { label: 'Office Stationery', path: '/products?category=stationery' },
    { label: 'Pantry Items', path: '/products?category=pantry' },
    { label: 'Facility & Tools', path: '/products?category=facility-tools' },
    { label: 'Printing Solutions', path: '/products?category=printing' },
];

const SOCIAL_LINKS = [
    { label: 'Facebook', icon: <Facebook />, href: '#' },
    { label: 'Twitter', icon: <Twitter />, href: '#' },
    { label: 'Instagram', icon: <Instagram />, href: '#' },
    { label: 'LinkedIn', icon: <Linkedin />, href: '#' },
];

export function Footer() {
    return (
        <footer className="footer" role="contentinfo">
            <div className="footer__inner">
                <div className="footer__grid">
                    {/* ── Column 1: Company Info ────────────── */}
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo" aria-label="PrimeServe Home">
                            <div className="footer__logo-icon" aria-hidden="true">P</div>
                            <span className="footer__logo-text">
                                Prime<span className="logo-serve">Serve</span>
                            </span>
                        </Link>
                        <p className="footer__description">
                            India's leading B2B marketplace for facility management supplies.
                            Bulk pricing, flexible credit terms, and professional procurement
                            for businesses of all sizes.
                        </p>
                        <div className="footer__socials">
                            {SOCIAL_LINKS.map(({ label, icon, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    className="footer__social-link"
                                    aria-label={label}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* ── Column 2: Quick Links ─────────────── */}
                    <div>
                        <h3 className="footer__heading">Quick Links</h3>
                        <nav className="footer__links" aria-label="Quick Links">
                            {QUICK_LINKS.map(({ label, path }) => (
                                <Link key={path} to={path} className="footer__link">
                                    <ChevronRight size={14} />
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* ── Column 3: Categories ──────────────── */}
                    <div>
                        <h3 className="footer__heading">Categories</h3>
                        <nav className="footer__links" aria-label="Product Categories">
                            {CATEGORY_LINKS.map(({ label, path }) => (
                                <Link key={path} to={path} className="footer__link">
                                    <ChevronRight size={14} />
                                    {label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* ── Column 4: Credit Support ──────────────── */}
                    <div className="footer__newsletter">
                        <h3 className="footer__heading">Credit Terms Support</h3>
                        <p className="footer__newsletter-text">
                            Need help with credit terms, payment options, or have questions
                            about your credit limit? Our team is here to assist you.
                        </p>

                        {/* Contact Options */}
                        <div className="footer__credit-contact">
                            <a href="tel:+919876543210" className="footer__credit-link" target="_blank" rel="noopener noreferrer">
                                <Phone size={18} />
                                <div>
                                    <span className="footer__credit-label">Call Us</span>
                                    <span className="footer__credit-value">+91 98765 43210</span>
                                </div>
                            </a>
                            <a href="mailto:credit@primeserve.in" className="footer__credit-link" target="_blank" rel="noopener noreferrer">
                                <Mail size={18} />
                                <div>
                                    <span className="footer__credit-label">Email Us</span>
                                    <span className="footer__credit-value">credit@primeserve.in</span>
                                </div>
                            </a>
                        </div>

                        {/* CTA Button */}
                        <a href="/credit-info" className="footer__credit-btn" target="_blank" rel="noopener noreferrer">
                            <HelpCircle size={16} />
                            Learn About Credit Terms
                        </a>

                        {/* Keep trust badges */}
                        <div className="footer__trust">
                            <span className="footer__trust-badge">
                                <ShieldCheck size={16} />
                                Secure Payments
                            </span>
                            <span className="footer__trust-badge">
                                <Truck size={16} />
                                Free Shipping 5K+
                            </span>
                            <span className="footer__trust-badge">
                                <CreditCard size={16} />
                                45-Day Credit
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Bottom Bar ───────────────────────── */}
            <div className="footer__bottom">
                <div className="footer__bottom-inner">
                    <p className="footer__copyright">
                        © {new Date().getFullYear()} PrimeServe. All rights reserved.
                    </p>
                    <nav className="footer__legal" aria-label="Legal links">
                        <Link to="/terms" className="footer__legal-link">Terms of Service</Link>
                        <Link to="/privacy" className="footer__legal-link">Privacy Policy</Link>
                        <Link to="/shipping" className="footer__legal-link">Shipping Policy</Link>
                        <Link to="/shipping" className="footer__legal-link">Return and Refund Policy</Link>
                        <Link to="/shipping" className="footer__legal-link">Security Policy</Link>
                        <Link to="/shipping" className="footer__legal-link">FAQ</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}
