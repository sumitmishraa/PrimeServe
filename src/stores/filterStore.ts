// ════════════════════════════════════════════════════════════
//   PrimeServe — Filter Store (Zustand)
//   Product filtering and sorting state
// ════════════════════════════════════════════════════════════

import { create } from 'zustand';
import type { ProductFilters, SortOption } from '../types';

interface FilterState {
    // Filter state
    filters: ProductFilters;
    sortBy: SortOption;
    viewMode: 'grid' | 'list';

    // Actions
    setCategory: (category: string) => void;
    setSubCategory: (subCategory: string | undefined) => void;
    toggleBrand: (brand: string) => void;
    setPriceRange: (min: number, max: number) => void;
    setRating: (rating: number | undefined) => void;
    setInStock: (inStock: boolean | undefined) => void;
    setSortBy: (sortBy: SortOption) => void;
    setViewMode: (viewMode: 'grid' | 'list') => void;
    clearFilters: () => void;
    clearAllFilters: () => void;
}

const initialFilters: ProductFilters = {
    category: undefined,
    subCategory: undefined,
    brands: [],
    priceMin: undefined,
    priceMax: undefined,
    rating: undefined,
    inStock: undefined,
};

export const useFilterStore = create<FilterState>((set) => ({
    filters: { ...initialFilters },
    sortBy: 'relevance',
    viewMode: 'grid',

    setCategory: (category: string) =>
        set((state) => ({
            filters: {
                ...state.filters,
                category,
                subCategory: undefined, // Reset subcategory when category changes
            },
        })),

    setSubCategory: (subCategory: string | undefined) =>
        set((state) => ({
            filters: { ...state.filters, subCategory },
        })),

    toggleBrand: (brand: string) =>
        set((state) => {
            const brands = state.filters.brands || [];
            const newBrands = brands.includes(brand)
                ? brands.filter((b) => b !== brand)
                : [...brands, brand];

            return {
                filters: {
                    ...state.filters,
                    brands: newBrands,
                },
            };
        }),

    setPriceRange: (min: number, max: number) =>
        set((state) => ({
            filters: {
                ...state.filters,
                priceMin: min,
                priceMax: max,
            },
        })),

    setRating: (rating: number | undefined) =>
        set((state) => ({
            filters: { ...state.filters, rating },
        })),

    setInStock: (inStock: boolean | undefined) =>
        set((state) => ({
            filters: { ...state.filters, inStock },
        })),

    setSortBy: (sortBy: SortOption) => set({ sortBy }),

    setViewMode: (viewMode: 'grid' | 'list') => set({ viewMode }),

    clearFilters: () =>
        set((state) => ({
            filters: {
                category: state.filters.category, // Keep category
                subCategory: undefined,
                brands: [],
                priceMin: undefined,
                priceMax: undefined,
                rating: undefined,
                inStock: undefined,
            },
        })),

    clearAllFilters: () =>
        set({
            filters: { ...initialFilters },
            sortBy: 'relevance',
        }),
}));
