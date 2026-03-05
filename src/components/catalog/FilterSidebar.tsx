import { useState } from 'react';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { useFilterStore } from '../../stores/filterStore';
import { CATEGORIES, BRANDS, MOCK_PRODUCTS } from '../../lib/mockData';
import './FilterSidebar.css';

export function FilterSidebar() {
    const {
        filters,
        setCategory,
        toggleBrand,
        setPriceRange,
        setInStock,
        clearAllFilters,
    } = useFilterStore();

    const [openSections, setOpenSections] = useState<Record<string, boolean>>({
        categories: true,
        brands: true,
        price: true,
        availability: true,
    });

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [priceMin, setPriceMin] = useState('');
    const [priceMax, setPriceMax] = useState('');

    const toggleSection = (section: string) => {
        setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
    };

    // Count products per category
    const categoryCounts = CATEGORIES.map((cat) => ({
        ...cat,
        count: MOCK_PRODUCTS.filter((p) => p.categoryId === cat.id).length,
    }));

    // Count products per brand
    const brandCounts = BRANDS.map((brand) => ({
        ...brand,
        count: MOCK_PRODUCTS.filter((p) => p.brandId === brand.id).length,
    })).filter((b) => b.count > 0);

    const handlePriceApply = () => {
        const min = priceMin ? parseInt(priceMin) * 100 : 0;
        const max = priceMax ? parseInt(priceMax) * 100 : 999999900;
        setPriceRange(min, max);
    };

    const hasActiveFilters =
        filters.category ||
        (filters.brands && filters.brands.length > 0) ||
        filters.priceMin !== undefined ||
        filters.priceMax !== undefined ||
        filters.inStock !== undefined;

    const filterContent = (
        <>
            {/* Categories */}
            <div className="filter-group">
                <button
                    className={`filter-group__trigger${openSections.categories ? ' filter-group__trigger--open' : ''}`}
                    onClick={() => toggleSection('categories')}
                    aria-expanded={openSections.categories}
                >
                    Categories
                    <ChevronDown size={16} />
                </button>
                {openSections.categories && (
                    <div className="filter-group__content">
                        {categoryCounts.map((cat) => (
                            <label key={cat.id} className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    className="filter-checkbox__input"
                                    checked={filters.category === cat.id}
                                    onChange={() =>
                                        setCategory(filters.category === cat.id ? '' : cat.id)
                                    }
                                />
                                <span className="filter-checkbox__label">{cat.name}</span>
                                <span className="filter-checkbox__count">{cat.count}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Brands */}
            <div className="filter-group">
                <button
                    className={`filter-group__trigger${openSections.brands ? ' filter-group__trigger--open' : ''}`}
                    onClick={() => toggleSection('brands')}
                    aria-expanded={openSections.brands}
                >
                    Brands
                    <ChevronDown size={16} />
                </button>
                {openSections.brands && (
                    <div className="filter-group__content">
                        {brandCounts.map((brand) => (
                            <label key={brand.id} className="filter-checkbox">
                                <input
                                    type="checkbox"
                                    className="filter-checkbox__input"
                                    checked={filters.brands?.includes(brand.id) ?? false}
                                    onChange={() => toggleBrand(brand.id)}
                                />
                                <span className="filter-checkbox__label">{brand.name}</span>
                                <span className="filter-checkbox__count">{brand.count}</span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Price Range */}
            <div className="filter-group">
                <button
                    className={`filter-group__trigger${openSections.price ? ' filter-group__trigger--open' : ''}`}
                    onClick={() => toggleSection('price')}
                    aria-expanded={openSections.price}
                >
                    Price Range
                    <ChevronDown size={16} />
                </button>
                {openSections.price && (
                    <div className="filter-price">
                        <div className="filter-price__range">
                            <input
                                type="number"
                                className="filter-price__input"
                                placeholder="₹ Min"
                                value={priceMin}
                                onChange={(e) => setPriceMin(e.target.value)}
                                onBlur={handlePriceApply}
                                min={0}
                            />
                            <span className="filter-price__separator">–</span>
                            <input
                                type="number"
                                className="filter-price__input"
                                placeholder="₹ Max"
                                value={priceMax}
                                onChange={(e) => setPriceMax(e.target.value)}
                                onBlur={handlePriceApply}
                                min={0}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Availability */}
            <div className="filter-group">
                <button
                    className={`filter-group__trigger${openSections.availability ? ' filter-group__trigger--open' : ''}`}
                    onClick={() => toggleSection('availability')}
                    aria-expanded={openSections.availability}
                >
                    Availability
                    <ChevronDown size={16} />
                </button>
                {openSections.availability && (
                    <div className="filter-group__content">
                        <label className="filter-checkbox">
                            <input
                                type="checkbox"
                                className="filter-checkbox__input"
                                checked={filters.inStock === true}
                                onChange={() =>
                                    setInStock(filters.inStock === true ? undefined : true)
                                }
                            />
                            <span className="filter-checkbox__label">In Stock Only</span>
                        </label>
                    </div>
                )}
            </div>
        </>
    );

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="filter-sidebar" aria-label="Product filters">
                <div className="filter-sidebar__header">
                    <h2 className="filter-sidebar__title">Filters</h2>
                    {hasActiveFilters && (
                        <button className="filter-sidebar__clear" onClick={clearAllFilters}>
                            Clear All
                        </button>
                    )}
                </div>
                {filterContent}
            </aside>

            {/* Mobile Toggle */}
            <button
                className="filter-mobile-toggle"
                onClick={() => setIsDrawerOpen(true)}
                aria-label="Open filters"
            >
                <SlidersHorizontal size={18} />
                Filters
                {hasActiveFilters && <span style={{ color: 'var(--color-teal)' }}>•</span>}
            </button>

            {/* Mobile Drawer Overlay */}
            <div
                className={`filter-drawer-overlay${isDrawerOpen ? ' filter-drawer-overlay--open' : ''}`}
                onClick={() => setIsDrawerOpen(false)}
            />

            {/* Mobile Drawer */}
            <div className={`filter-drawer${isDrawerOpen ? ' filter-drawer--open' : ''}`}>
                <div className="filter-drawer__handle" />
                <div className="filter-sidebar__header">
                    <h2 className="filter-sidebar__title">Filters</h2>
                    <button
                        onClick={() => setIsDrawerOpen(false)}
                        style={{
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--neutral-500)',
                        }}
                        aria-label="Close filters"
                    >
                        <X size={20} />
                    </button>
                </div>
                {filterContent}
                <div className="filter-drawer__actions">
                    <button
                        className="filter-drawer__btn filter-drawer__btn--clear"
                        onClick={() => {
                            clearAllFilters();
                            setPriceMin('');
                            setPriceMax('');
                        }}
                    >
                        Clear All
                    </button>
                    <button
                        className="filter-drawer__btn filter-drawer__btn--apply"
                        onClick={() => setIsDrawerOpen(false)}
                    >
                        Apply Filters
                    </button>
                </div>
            </div>
        </>
    );
}
