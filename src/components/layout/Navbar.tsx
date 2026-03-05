import { useState, useCallback, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
    Search,
    ShoppingCart,
    User,
    Menu,
    X,
    ChevronDown,
    Crown,
    Info,
    Phone,
    MessageCircle,
    LayoutGrid,
    SprayCan,
    PenTool,
    Coffee,
    Wrench,
    Printer,
} from 'lucide-react';
import { SignInModal } from '../auth/SignInModal';
import { useCartStore, selectItemCount } from '../../stores/cartStore';
import './Navbar.css';

interface CategoryItem {
    label: string;
    path: string;
    icon: React.ReactNode;
}

const CATEGORIES: CategoryItem[] = [
    { label: 'Housekeeping Materials', path: '/products?category=housekeeping', icon: <LayoutGrid size={18} /> },
    { label: 'Cleaning Chemicals', path: '/products?category=cleaning-chemicals', icon: <SprayCan size={18} /> },
    { label: 'Office Stationery', path: '/products?category=stationery', icon: <PenTool size={18} /> },
    { label: 'Pantry Items', path: '/products?category=pantry', icon: <Coffee size={18} /> },
    { label: 'Facility & Tools', path: '/products?category=facility-tools', icon: <Wrench size={18} /> },
    { label: 'Printing Solutions', path: '/products?category=printing', icon: <Printer size={18} /> },
];

interface DrawerNavItem {
    label: string;
    path: string;
    icon: React.ReactNode;
    highlight?: boolean;
}

const DRAWER_NAV_ITEMS: DrawerNavItem[] = [
    { label: 'About Us', path: '/about', icon: <Info size={20} /> },
    { label: 'Contact Us', path: '/contact', icon: <MessageCircle size={20} /> },
    { label: 'Pro Plan', path: '/pro', icon: <Crown size={20} />, highlight: true },
];

const PHONE_NUMBER = '+91 98765 43210';

export function Navbar() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isCategoryOpen, setIsCategoryOpen] = useState(false);
    const [isDrawerCategoryOpen, setIsDrawerCategoryOpen] = useState(false);
    const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);

    const cartItemCount = useCartStore(selectItemCount);

    const drawerRef = useRef<HTMLDivElement>(null);
    const categoryRef = useRef<HTMLDivElement>(null);
    const categoryTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const location = useLocation();

    // Close drawer on route change
    useEffect(() => {
        setIsDrawerOpen(false);
    }, [location.pathname]);

    // Lock body scroll when drawer is open
    useEffect(() => {
        if (isDrawerOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isDrawerOpen]);



    // Close everything on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsDrawerOpen(false);
                setIsCategoryOpen(false);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
        };
    }, []);

    const toggleDrawer = useCallback(() => {
        setIsDrawerOpen((prev) => !prev);
    }, []);



    const handleCategoryEnter = useCallback(() => {
        if (categoryTimeoutRef.current) clearTimeout(categoryTimeoutRef.current);
        setIsCategoryOpen(true);
    }, []);

    const handleCategoryLeave = useCallback(() => {
        categoryTimeoutRef.current = setTimeout(() => {
            setIsCategoryOpen(false);
        }, 150);
    }, []);

    return (
        <header className="navbar" role="banner">
            <div className="navbar__inner">
                {/* 1. Logo */}
                <Link to="/" className="navbar__logo" aria-label="PrimeServe Home">
                    <div className="navbar__logo-icon" aria-hidden="true">P</div>
                    <span className="navbar__logo-text">
                        <span className="logo-prime">Prime</span>
                        <span className="logo-serve">Serve</span>
                    </span>
                </Link>

                {/* 2. Desktop Search Bar */}
                <div className="navbar__search">
                    <Search size={18} className="navbar__search-icon" />
                    <input
                        type="text"
                        className="navbar__search-input"
                        placeholder="Search products, categories…"
                        aria-label="Search products"
                    />
                </div>

                {/* Desktop Nav — center links */}
                <nav className="navbar__nav" aria-label="Main navigation">
                    {/* 3. Categories Dropdown */}
                    <div
                        ref={categoryRef}
                        className="navbar__category-wrapper"
                        onMouseEnter={handleCategoryEnter}
                        onMouseLeave={handleCategoryLeave}
                    >
                        <button
                            className={`navbar__link navbar__link--dropdown${isCategoryOpen ? ' navbar__link--active' : ''}`}
                            aria-expanded={isCategoryOpen}
                            aria-haspopup="true"
                            onClick={() => setIsCategoryOpen((prev) => !prev)}
                        >
                            Categories
                            <ChevronDown
                                size={16}
                                className={`navbar__chevron${isCategoryOpen ? ' navbar__chevron--open' : ''}`}
                            />
                        </button>

                        {/* Dropdown Panel */}
                        <div
                            className={`navbar__dropdown${isCategoryOpen ? ' navbar__dropdown--open' : ''}`}
                            role="menu"
                        >
                            {CATEGORIES.map(({ label, path, icon }) => (
                                <Link
                                    key={path}
                                    to={path}
                                    className="navbar__dropdown-item"
                                    role="menuitem"
                                    onClick={() => setIsCategoryOpen(false)}
                                >
                                    <span className="navbar__dropdown-icon">{icon}</span>
                                    {label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* 5. About Us */}
                    <NavLink
                        to="/about"
                        className={({ isActive }) =>
                            `navbar__link${isActive ? ' navbar__link--active' : ''}`
                        }
                    >
                        About Us
                    </NavLink>

                    {/* 6. Contact Us */}
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            `navbar__link${isActive ? ' navbar__link--active' : ''}`
                        }
                    >
                        Contact Us
                    </NavLink>
                </nav>

                {/* Right Actions */}
                <div className="navbar__actions">
                    {/* 8. Phone Number */}
                    <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="navbar__phone">
                        <Phone size={16} />
                        <span className="navbar__phone-text">{PHONE_NUMBER}</span>
                    </a>

                    {/* 9. Cart */}
                    <Link
                        to="/cart"
                        className="navbar__icon-btn"
                        aria-label={`Shopping cart, ${cartItemCount} items`}
                    >
                        <ShoppingCart size={22} />
                        {cartItemCount > 0 && (
                            <span className="navbar__cart-badge" aria-hidden="true">
                                {cartItemCount}
                            </span>
                        )}
                    </Link>

                    {/* 10. Sign In */}
                    <button
                        className="navbar__signin"
                        aria-label="Sign in"
                        onClick={() => setIsSignInModalOpen(true)}
                    >
                        <User size={18} />
                        Sign In
                    </button>

                    {/* 11. Pro Plan */}
                    <NavLink
                        to="/pro"
                        className={({ isActive }) =>
                            `navbar__link navbar__link--pro${isActive ? ' navbar__link--active' : ''}`
                        }
                    >
                        <Crown size={15} />
                        Pro Plan
                    </NavLink>

                    {/* Hamburger (Mobile / Tablet) */}
                    <button
                        className="navbar__hamburger"
                        onClick={toggleDrawer}
                        aria-label={isDrawerOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isDrawerOpen}
                        aria-controls="mobile-drawer"
                    >
                        {isDrawerOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* ── Mobile Drawer Overlay ──────────────── */}
            <div
                className={`navbar__overlay${isDrawerOpen ? ' navbar__overlay--open' : ''}`}
                onClick={() => setIsDrawerOpen(false)}
                aria-hidden="true"
            />

            {/* ── Mobile Drawer ──────────────────────── */}
            <nav
                id="mobile-drawer"
                ref={drawerRef}
                className={`navbar__drawer${isDrawerOpen ? ' navbar__drawer--open' : ''}`}
                aria-label="Mobile navigation"
                role="dialog"
                aria-modal={isDrawerOpen}
            >
                {/* Drawer Header */}
                <div className="navbar__drawer-header">
                    <Link
                        to="/"
                        className="navbar__logo"
                        aria-label="PrimeServe Home"
                        onClick={() => setIsDrawerOpen(false)}
                    >
                        <div className="navbar__logo-icon" aria-hidden="true">P</div>
                        <span className="navbar__logo-text">
                            <span className="logo-prime">Prime</span>
                            <span className="logo-serve">Serve</span>
                        </span>
                    </Link>
                    <button
                        className="navbar__drawer-close"
                        onClick={() => setIsDrawerOpen(false)}
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Drawer Search */}
                <div className="navbar__drawer-search">
                    <div className="navbar__drawer-search-wrapper">
                        <Search className="navbar__drawer-search-icon" size={18} />
                        <input
                            type="text"
                            className="navbar__drawer-search-input"
                            placeholder="Search products…"
                            aria-label="Search products"
                        />
                    </div>
                </div>

                {/* Drawer — Categories Accordion */}
                <div className="navbar__drawer-nav">
                    <button
                        className="navbar__drawer-link navbar__drawer-accordion-trigger"
                        onClick={() => setIsDrawerCategoryOpen((prev) => !prev)}
                        aria-expanded={isDrawerCategoryOpen}
                    >
                        <LayoutGrid size={20} />
                        Categories
                        <ChevronDown
                            size={18}
                            className={`navbar__drawer-chevron${isDrawerCategoryOpen ? ' navbar__drawer-chevron--open' : ''}`}
                        />
                    </button>

                    {isDrawerCategoryOpen && (
                        <div className="navbar__drawer-sub-links">
                            {CATEGORIES.map(({ label, path, icon }) => (
                                <Link
                                    key={path}
                                    to={path}
                                    className="navbar__drawer-sub-link"
                                    onClick={() => setIsDrawerOpen(false)}
                                >
                                    {icon}
                                    {label}
                                </Link>
                            ))}
                        </div>
                    )}

                    <div className="navbar__drawer-divider" />

                    {/* Regular nav links */}
                    {DRAWER_NAV_ITEMS.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `navbar__drawer-link${isActive ? ' navbar__drawer-link--active' : ''}${item.highlight ? ' navbar__drawer-link--pro' : ''}`
                            }
                            onClick={() => setIsDrawerOpen(false)}
                        >
                            {item.icon}
                            {item.label}
                        </NavLink>
                    ))}
                </div>

                <div className="navbar__drawer-divider" />

                {/* Drawer — Phone */}
                <div className="navbar__drawer-phone">
                    <a href={`tel:${PHONE_NUMBER.replace(/\s/g, '')}`} className="navbar__drawer-phone-link">
                        <Phone size={18} />
                        {PHONE_NUMBER}
                    </a>
                </div>

                {/* Drawer Footer */}
                <div className="navbar__drawer-footer">
                    <button
                        className="navbar__drawer-signin"
                        aria-label="Sign in"
                        onClick={() => { setIsDrawerOpen(false); setIsSignInModalOpen(true); }}
                    >
                        <User size={20} />
                        Sign In
                    </button>
                </div>
            </nav>


            {/* Sign In Modal */}
            <SignInModal isOpen={isSignInModalOpen} onClose={() => setIsSignInModalOpen(false)} />
        </header>
    );
}
