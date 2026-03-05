import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, X, SearchX } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Pagination } from '../components/ui/Pagination';
import { ProductCard } from '../components/catalog/ProductCard';
import { FilterSidebar } from '../components/catalog/FilterSidebar';
import { useFilterStore } from '../stores/filterStore';
import { MOCK_PRODUCTS, CATEGORIES } from '../lib/mockData';
import type { SortOption } from '../types';
import './CatalogPage.css';

const ITEMS_PER_PAGE = 24;

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'price-asc', label: 'Price: Low → High' },
    { value: 'price-desc', label: 'Price: High → Low' },
    { value: 'best-selling', label: 'Best Selling' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' },
];

export function CatalogPage() {
    const [searchParams] = useSearchParams();
    const [currentPage, setCurrentPage] = useState(1);
    const [isSortOpen, setIsSortOpen] = useState(false);

    const {
        filters,
        sortBy,
        setCategory,
        toggleBrand,
        setPriceRange,
        setInStock,
        setSortBy,
        clearAllFilters,
    } = useFilterStore();

    // Sync URL ?category= param to filter store on mount
    useEffect(() => {
        const urlCategory = searchParams.get('category');
        if (urlCategory && urlCategory !== filters.category) {
            setCategory(urlCategory);
        }
    }, [searchParams]);  // eslint-disable-line react-hooks/exhaustive-deps

    // Filter products
    const filteredProducts = useMemo(() => {
        let products = [...MOCK_PRODUCTS];

        // Category
        if (filters.category) {
            products = products.filter((p) => p.categoryId === filters.category);
        }

        // Brands
        if (filters.brands && filters.brands.length > 0) {
            products = products.filter((p) => filters.brands!.includes(p.brandId));
        }

        // Price range
        if (filters.priceMin !== undefined) {
            products = products.filter((p) => p.price >= filters.priceMin!);
        }
        if (filters.priceMax !== undefined) {
            products = products.filter((p) => p.price <= filters.priceMax!);
        }

        // In stock only
        if (filters.inStock) {
            products = products.filter((p) => p.stockStatus !== 'out-of-stock');
        }

        // Sort
        switch (sortBy) {
            case 'price-asc':
                products.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                products.sort((a, b) => b.price - a.price);
                break;
            case 'best-selling':
                products.sort((a, b) => b.reviewCount - a.reviewCount);
                break;
            case 'rating':
                products.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                products.sort((a, b) => parseInt(b.id) - parseInt(a.id));
                break;
            default: // relevance — featured first
                products.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        }

        return products;
    }, [filters, sortBy]);

    // Pagination
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const paginatedProducts = filteredProducts.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const startItem = (currentPage - 1) * ITEMS_PER_PAGE + 1;
    const endItem = Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filters, sortBy]);

    // Build breadcrumb
    const currentCategory = CATEGORIES.find((c) => c.id === filters.category);
    const breadcrumbItems = [
        { label: 'Products', path: '/products' },
        ...(currentCategory ? [{ label: currentCategory.name }] : []),
    ];

    // Active filter chips
    const activeChips: { key: string; label: string; onRemove: () => void }[] = [];

    if (filters.category) {
        const cat = CATEGORIES.find((c) => c.id === filters.category);
        if (cat) {
            activeChips.push({
                key: `cat-${cat.id}`,
                label: cat.name,
                onRemove: () => setCategory(''),
            });
        }
    }

    if (filters.brands) {
        filters.brands.forEach((brandId) => {
            const brand = MOCK_PRODUCTS.find((p) => p.brandId === brandId);
            if (brand) {
                activeChips.push({
                    key: `brand-${brandId}`,
                    label: brand.brandName,
                    onRemove: () => toggleBrand(brandId),
                });
            }
        });
    }

    if (filters.priceMin !== undefined || filters.priceMax !== undefined) {
        const min = filters.priceMin ? `₹${filters.priceMin / 100}` : '₹0';
        const max = filters.priceMax && filters.priceMax < 999999900 ? `₹${filters.priceMax / 100}` : '₹∞';
        activeChips.push({
            key: 'price',
            label: `${min} – ${max}`,
            onRemove: () => setPriceRange(0, 999999900),
        });
    }

    if (filters.inStock) {
        activeChips.push({
            key: 'instock',
            label: 'In Stock Only',
            onRemove: () => setInStock(undefined),
        });
    }

    const currentSortLabel = SORT_OPTIONS.find((o) => o.value === sortBy)?.label ?? 'Sort';

    // Close sort on outside click
    useEffect(() => {
        const handleClick = () => setIsSortOpen(false);
        if (isSortOpen) {
            document.addEventListener('click', handleClick);
            return () => document.removeEventListener('click', handleClick);
        }
    }, [isSortOpen]);

    return (
        <div className="catalog-page">
            {/* Breadcrumb */}
            <div className="catalog-page__breadcrumb">
                <Breadcrumb items={breadcrumbItems} />
            </div>

            {/* Page Header */}
            <div className="catalog-page__header">
                <h1 className="catalog-page__title">
                    {currentCategory ? currentCategory.name : 'All Products'}
                </h1>
                <p className="catalog-page__count">
                    {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
                </p>
            </div>

            {/* Main Content */}
            <div className="catalog-page__content">
                {/* Sidebar */}
                <FilterSidebar />

                {/* Product Area */}
                <div className="catalog-page__main">
                    {/* Toolbar */}
                    <div className="catalog-toolbar">
                        <div className="catalog-toolbar__left">
                            {/* Active Filter Chips */}
                            {activeChips.length > 0 && (
                                <div className="filter-chips">
                                    {activeChips.map((chip) => (
                                        <span key={chip.key} className="filter-chip">
                                            {chip.label}
                                            <button
                                                className="filter-chip__remove"
                                                onClick={chip.onRemove}
                                                aria-label={`Remove ${chip.label} filter`}
                                            >
                                                <X size={12} />
                                            </button>
                                        </span>
                                    ))}
                                    {activeChips.length > 1 && (
                                        <button
                                            className="filter-chip__remove"
                                            onClick={clearAllFilters}
                                            style={{
                                                fontSize: 'var(--text-caption)',
                                                color: 'var(--color-teal)',
                                                background: 'none',
                                                border: 'none',
                                                cursor: 'pointer',
                                                fontWeight: 600,
                                                width: 'auto',
                                                height: 'auto',
                                                padding: '4px 8px',
                                            }}
                                        >
                                            Clear All
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="catalog-toolbar__right">
                            {/* Results count */}
                            {filteredProducts.length > 0 && (
                                <span style={{ fontSize: 'var(--text-body-sm)', color: 'var(--neutral-500)', whiteSpace: 'nowrap' }}>
                                    Showing {startItem}–{endItem} of {filteredProducts.length}
                                </span>
                            )}

                            {/* Sort Dropdown */}
                            <div className="sort-dropdown">
                                <button
                                    className={`sort-dropdown__trigger${isSortOpen ? ' sort-dropdown__trigger--open' : ''}`}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsSortOpen(!isSortOpen);
                                    }}
                                >
                                    Sort: {currentSortLabel}
                                    <ChevronDown size={16} />
                                </button>
                                {isSortOpen && (
                                    <div className="sort-dropdown__menu">
                                        {SORT_OPTIONS.map((option) => (
                                            <button
                                                key={option.value}
                                                className={`sort-dropdown__option${sortBy === option.value ? ' sort-dropdown__option--active' : ''}`}
                                                onClick={() => {
                                                    setSortBy(option.value);
                                                    setIsSortOpen(false);
                                                }}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    {paginatedProducts.length > 0 ? (
                        <div className="product-grid">
                            {paginatedProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="catalog-no-results">
                            <SearchX size={64} className="catalog-no-results__icon" />
                            <h3 className="catalog-no-results__title">No products found</h3>
                            <p className="catalog-no-results__text">
                                Try adjusting your filters or search criteria.
                            </p>
                            <button className="catalog-no-results__btn" onClick={clearAllFilters}>
                                Clear All Filters
                            </button>
                        </div>
                    )}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="catalog-page__pagination">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
