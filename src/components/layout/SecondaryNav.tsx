import { useState, useCallback, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import './SecondaryNav.css';

interface Subcategory {
    label: string;
    path: string;
}

interface CategoryItem {
    label: string;
    subcategories: Subcategory[];
}

const CATEGORIES: CategoryItem[] = [
    {
        label: 'Housekeeping Materials',
        subcategories: [
            { label: 'Mops & Brooms', path: '/products?category=housekeeping&sub=mops-brooms' },
            { label: 'Trash Bags & Bins', path: '/products?category=housekeeping&sub=trash-bags' },
            { label: 'Gloves & Protective Gear', path: '/products?category=housekeeping&sub=gloves' },
            { label: 'Cleaning Tools', path: '/products?category=housekeeping&sub=cleaning-tools' },
            { label: 'Dusters & Scrubbers', path: '/products?category=housekeeping&sub=dusters' },
            { label: 'View All', path: '/products?category=housekeeping' },
        ],
    },
    {
        label: 'Cleaning Supplies',
        subcategories: [
            { label: 'Floor Care', path: '/products?category=cleaning&sub=floor-care' },
            { label: 'Glass & Surface Cleaners', path: '/products?category=cleaning&sub=surface' },
            { label: 'Disinfectants', path: '/products?category=cleaning&sub=disinfectants' },
            { label: 'Hand & Body Care', path: '/products?category=cleaning&sub=hand-care' },
            { label: 'Toilet Care', path: '/products?category=cleaning&sub=toilet-care' },
            { label: 'View All', path: '/products?category=cleaning' },
        ],
    },
    {
        label: 'Office Essentials',
        subcategories: [
            { label: 'Writing Instruments', path: '/products?category=office&sub=writing' },
            { label: 'Paper Products', path: '/products?category=office&sub=paper' },
            { label: 'Desk Accessories', path: '/products?category=office&sub=desk' },
            { label: 'Filing & Storage', path: '/products?category=office&sub=filing' },
            { label: 'Presentation Supplies', path: '/products?category=office&sub=presentation' },
            { label: 'View All', path: '/products?category=office' },
        ],
    },
    {
        label: 'Pantry & Beverages',
        subcategories: [
            { label: 'Tea & Coffee', path: '/products?category=pantry&sub=tea-coffee' },
            { label: 'Snacks & Refreshments', path: '/products?category=pantry&sub=snacks' },
            { label: 'Disposable Items', path: '/products?category=pantry&sub=disposables' },
            { label: 'Water & Beverages', path: '/products?category=pantry&sub=beverages' },
            { label: 'Sugar & Condiments', path: '/products?category=pantry&sub=condiments' },
            { label: 'View All', path: '/products?category=pantry' },
        ],
    },
    {
        label: 'Facility Management',
        subcategories: [
            { label: 'Safety Equipment', path: '/products?category=facility&sub=safety' },
            { label: 'Maintenance Tools', path: '/products?category=facility&sub=maintenance' },
            { label: 'Signage & Displays', path: '/products?category=facility&sub=signage' },
            { label: 'Access Control', path: '/products?category=facility&sub=access-control' },
            { label: 'Pest Control', path: '/products?category=facility&sub=pest-control' },
            { label: 'View All', path: '/products?category=facility' },
        ],
    },
    {
        label: 'Business Solutions',
        subcategories: [
            { label: 'Bulk Orders', path: '/bulk-orders' },
            { label: 'Custom Procurement', path: '/custom-procurement' },
            { label: 'Subscription Plans', path: '/subscriptions' },
            { label: 'Vendor Management', path: '/vendor-management' },
            { label: 'Consultation Services', path: '/consultation' },
            { label: 'View All', path: '/solutions' },
        ],
    },
];

export function SecondaryNav() {
    const [openDropdown, setOpenDropdown] = useState<number | null>(null);
    const timeoutRefs = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

    // Cleanup timeouts on unmount
    useEffect(() => {
        return () => {
            timeoutRefs.current.forEach((timeout) => clearTimeout(timeout));
            timeoutRefs.current.clear();
        };
    }, []);

    const handleMouseEnter = useCallback((index: number) => {
        // Clear any pending close timeout for this dropdown
        const timeout = timeoutRefs.current.get(index);
        if (timeout) {
            clearTimeout(timeout);
            timeoutRefs.current.delete(index);
        }
        setOpenDropdown(index);
    }, []);

    const handleMouseLeave = useCallback((index: number) => {
        // Delay closing to allow moving mouse to dropdown
        const timeout = setTimeout(() => {
            setOpenDropdown(null);
            timeoutRefs.current.delete(index);
        }, 150);
        timeoutRefs.current.set(index, timeout);
    }, []);

    // Close on Escape key
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpenDropdown(null);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <nav className="secondary-nav" role="navigation" aria-label="Product categories">
            <div className="secondary-nav__inner">
                {CATEGORIES.map((category, index) => (
                    <div
                        key={index}
                        className="secondary-nav__item"
                        onMouseEnter={() => handleMouseEnter(index)}
                        onMouseLeave={() => handleMouseLeave(index)}
                    >
                        <button
                            className={`secondary-nav__trigger${openDropdown === index ? ' secondary-nav__trigger--active' : ''}`}
                            aria-expanded={openDropdown === index}
                            aria-haspopup="true"
                            onClick={() => setOpenDropdown(openDropdown === index ? null : index)}
                        >
                            {category.label}
                            <ChevronDown
                                size={14}
                                className={`secondary-nav__chevron${openDropdown === index ? ' secondary-nav__chevron--open' : ''}`}
                            />
                        </button>

                        {/* Dropdown Menu */}
                        <div
                            className={`secondary-nav__dropdown${openDropdown === index ? ' secondary-nav__dropdown--open' : ''}`}
                            role="menu"
                        >
                            {category.subcategories.map((subcategory, subIndex) => (
                                <Link
                                    key={subIndex}
                                    to={subcategory.path}
                                    className={`secondary-nav__dropdown-item${subcategory.label === 'View All' ? ' secondary-nav__dropdown-item--highlight' : ''}`}
                                    role="menuitem"
                                    onClick={() => setOpenDropdown(null)}
                                >
                                    {subcategory.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </nav>
    );
}
