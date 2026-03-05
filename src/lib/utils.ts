// ════════════════════════════════════════════════════════════
//   PrimeServe — Shared Utility Functions
// ════════════════════════════════════════════════════════════

/**
 * Format a price in paise to a human-readable INR string.
 * e.g. 45000 → "₹450.00", 125000 → "₹1,250.00"
 */
export function formatPrice(paise: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(paise / 100);
}

/**
 * Get the applicable unit price based on quantity and pricing tiers.
 * Returns the base price if no tier matches.
 */
export function getTierPrice(
    quantity: number,
    pricingTiers: { minQty: number; maxQty: number | null; price: number }[],
    basePrice: number
): number {
    if (!pricingTiers || pricingTiers.length === 0) return basePrice;

    const sorted = [...pricingTiers].sort((a, b) => a.minQty - b.minQty);

    for (let i = sorted.length - 1; i >= 0; i--) {
        const tier = sorted[i];
        if (quantity >= tier.minQty) {
            if (tier.maxQty === null || quantity <= tier.maxQty) {
                return tier.price;
            }
        }
    }

    return basePrice;
}

/**
 * Format a date range for estimated delivery.
 * e.g. "Mar 8 – Mar 12, 2026"
 */
export function formatDeliveryDateRange(daysMin: number, daysMax: number): string {
    const now = new Date();
    const startDate = new Date(now);
    startDate.setDate(now.getDate() + daysMin);
    const endDate = new Date(now);
    endDate.setDate(now.getDate() + daysMax);

    const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    const start = startDate.toLocaleDateString('en-IN', opts);
    const end = endDate.toLocaleDateString('en-IN', {
        ...opts,
        year: 'numeric',
    });

    return `${start} – ${end}`;
}
