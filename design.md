# PrimeServe — Design System & UI Specification

> **Version**: 1.0  
> **Last Updated**: 27 February 2026  
> **Status**: Draft  
> **Reference**: DCG PAC branded products site  
> **Frontend Framework**: React 18+ (Vite, TypeScript, React Router)

### Implementation Context

This design system is built for a **React single-page application** powered by **Vite**. All design tokens are defined as **CSS custom properties** in a `src/styles/tokens.css` file and consumed by React components via vanilla CSS (no Tailwind). Components are implemented as React functional components with TypeScript. Styling uses CSS Modules or co-located `.css` files per component, referencing the token variables defined below.

---

## 1. Color System

### 1.1 Primary Brand Colors

| Token | Name | Hex | Usage |
|-------|------|-----|-------|
| `--color-navy` | Navy Blue (Primary) | `#1A365D` | Headers, primary CTAs, key UI elements |
| `--color-teal` | Teal (Accent) | `#0694A2` | Highlights, hover states, interactive elements |

### 1.2 Navy Variants

| Token | Hex | Opacity / Tint | Usage |
|-------|-----|----------------|-------|
| `--color-navy-50` | `#EBF0F7` | Lightest | Page backgrounds, subtle fills |
| `--color-navy-100` | `#C9D6E8` | Light | Alternate row backgrounds, disabled states |
| `--color-navy-200` | `#93ADC8` | Medium-Light | Secondary borders, dividers |
| `--color-navy-700` | `#142B4D` | Dark | Heading text on white backgrounds |
| `--color-navy-900` | `#0D1B30` | Darkest | Footer backgrounds, high-contrast text |

### 1.3 Teal Variants

| Token | Hex | Opacity / Tint | Usage |
|-------|-----|----------------|-------|
| `--color-teal-50` | `#E6F7F8` | Lightest | Info backgrounds, hover tints |
| `--color-teal-100` | `#B3E8EB` | Light | Secondary action backgrounds |
| `--color-teal-200` | `#80D9DE` | Medium-Light | Accent borders, icon fills |
| `--color-teal-700` | `#057A85` | Dark | Active / pressed interactive states |
| `--color-teal-900` | `#034E55` | Darkest | High-contrast teal text |

### 1.4 Semantic Colors

| Token | Name | Hex | Usage |
|-------|------|-----|-------|
| `--color-success` | Success | `#10B981` | Confirmations, in-stock, positive states |
| `--color-success-light` | Success Background | `#D1FAE5` | Success alert backgrounds |
| `--color-success-dark` | Success Emphasis | `#059669` | Success text on light backgrounds |
| `--color-warning` | Warning | `#F59E0B` | Cautionary messages, low-stock |
| `--color-warning-light` | Warning Background | `#FEF3C7` | Warning alert backgrounds |
| `--color-warning-dark` | Warning Emphasis | `#D97706` | Warning text on light backgrounds |
| `--color-error` | Error | `#EF4444` | Errors, out-of-stock, critical alerts |
| `--color-error-light` | Error Background | `#FEE2E2` | Error alert backgrounds |
| `--color-error-dark` | Error Emphasis | `#DC2626` | Error text on light backgrounds |
| `--color-info` | Info | `#0694A2` | Informational messages (uses teal) |
| `--color-info-light` | Info Background | `#E6F7F8` | Info alert backgrounds |
| `--color-info-dark` | Info Emphasis | `#057A85` | Info text on light backgrounds |

### 1.5 Neutral Scale

| Token | Hex | Usage |
|-------|-----|-------|
| `--neutral-0` | `#FFFFFF` | Backgrounds, card surfaces |
| `--neutral-50` | `#F9FAFB` | Page background, subtle alternation |
| `--neutral-100` | `#F3F4F6` | Input backgrounds, hover fills |
| `--neutral-200` | `#E5E7EB` | Borders, dividers |
| `--neutral-300` | `#D1D5DB` | Disabled text, placeholder borders |
| `--neutral-400` | `#9CA3AF` | Placeholder text, muted icons |
| `--neutral-500` | `#6B7280` | Secondary text, captions |
| `--neutral-600` | `#4B5563` | Body text |
| `--neutral-700` | `#374151` | Headings on white |
| `--neutral-800` | `#1F2937` | Primary text |
| `--neutral-900` | `#111827` | High-contrast text, near-black |

---

## 2. Brand Gradients

### 2.1 Primary Gradient

```css
--gradient-primary: linear-gradient(135deg, #1A365D 0%, #0694A2 100%);
```

**Use for**: Hero sections, primary CTA buttons, featured banners.

### 2.2 Hover Gradient

```css
--gradient-hover: linear-gradient(135deg, #224775 0%, #08A8B8 100%);
```

**Use for**: Hover state of primary gradient elements (lighter version).

### 2.3 Subtle Gradient

```css
--gradient-subtle: linear-gradient(135deg, rgba(26, 54, 93, 0.08) 0%, rgba(6, 148, 162, 0.08) 100%);
```

**Use for**: Background sections, card surfaces, feature blocks. Provides a gentle brand tint without overpowering content.

### 2.4 Gradient Text Utility

```css
.gradient-text {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## 3. Glassmorphism System

### 3.1 Standard Glass (Default UI Elements)

```css
--glass-standard-bg: rgba(255, 255, 255, 0.80);
--glass-standard-blur: 16px;
--glass-standard-border: 1px solid rgba(255, 255, 255, 0.30);
--glass-standard-shadow: 0 4px 16px rgba(26, 54, 93, 0.08);
```

| Property | Value |
|----------|-------|
| Background | 80 % white |
| Backdrop Blur | 16 px |
| Border | 1 px semi-transparent white |
| Shadow | Soft navy-tinted |
| **Use for** | Standard cards, navigation bar, content containers |

### 3.2 Heavy Glass (Modals & Overlays)

```css
--glass-heavy-bg: rgba(255, 255, 255, 0.88);
--glass-heavy-blur: 24px;
--glass-heavy-border: 1px solid rgba(255, 255, 255, 0.40);
--glass-heavy-shadow: 0 8px 32px rgba(26, 54, 93, 0.15);
```

| Property | Value |
|----------|-------|
| Background | 88 % white |
| Backdrop Blur | 24 px |
| Border | 1 px semi-transparent white |
| Shadow | Stronger navy-tinted |
| **Use for** | Modal dialogs, dropdown menus, overlay panels |

### 3.3 Light Glass (Inline Elements)

```css
--glass-light-bg: rgba(255, 255, 255, 0.60);
--glass-light-blur: 10px;
--glass-light-border: 1px solid rgba(255, 255, 255, 0.20);
--glass-light-shadow: 0 2px 8px rgba(26, 54, 93, 0.05);
```

| Property | Value |
|----------|-------|
| Background | 60 % white |
| Backdrop Blur | 10 px |
| Border | 1 px semi-transparent white |
| Shadow | Minimal |
| **Use for** | Badges, tags, inline accents, trust badges |

### 3.4 Glass Utility Classes

```css
.glass          { /* Standard Glass */ }
.glass-heavy    { /* Heavy Glass   */ }
.glass-light    { /* Light Glass   */ }
```

Apply these classes to any container for quick glassmorphism styling.

---

## 4. Shadow System

Five elevation levels from subtle to dramatic:

| Token | CSS Value | Use Case |
|-------|-----------|----------|
| `--shadow-xs` | `0 1px 2px rgba(26, 54, 93, 0.05)` | Resting cards, input fields |
| `--shadow-sm` | `0 2px 6px rgba(26, 54, 93, 0.08)` | Hovered inputs, minor elevation |
| `--shadow-md` | `0 4px 16px rgba(26, 54, 93, 0.10)` | Cards (default), buttons |
| `--shadow-lg` | `0 8px 24px rgba(26, 54, 93, 0.14)` | Dropdowns, popovers, tooltips |
| `--shadow-xl` | `0 16px 48px rgba(26, 54, 93, 0.18)` | Modals, full-screen overlays |

**Component ↔ Elevation mapping**:

| Component | Resting | Hover / Active |
|-----------|---------|----------------|
| Cards | `--shadow-xs` | `--shadow-md` |
| Buttons | `--shadow-xs` | `--shadow-sm` |
| Dropdowns | `--shadow-lg` | — |
| Modals | `--shadow-xl` | — |
| Navigation | `--shadow-sm` | — |

---

## 5. Border Radius Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | `4px` | Badges, tags, chips |
| `--radius-md` | `8px` | Buttons, inputs, small cards |
| `--radius-lg` | `12px` | Cards, containers, dropdowns |
| `--radius-xl` | `16px` | Featured cards, image containers |
| `--radius-2xl` | `24px` | Hero elements, promoted sections |
| `--radius-full` | `9999px` | Avatars, pill badges, toggle switches |

---

## 6. Typography System

### 6.1 Font Family

```css
--font-primary: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```

**Google Fonts import** (weights 400, 500, 600, 700, 800):

```html
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

### 6.2 Type Scale

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|-------|------|--------|-------------|----------------|-------|
| `--text-display` | `3.5rem` (56 px) | 800 | 1.1 | `-0.02em` | Hero headline |
| `--text-h1` | `2.5rem` (40 px) | 700 | 1.2 | `-0.015em` | Page titles |
| `--text-h2` | `2rem` (32 px) | 700 | 1.25 | `-0.01em` | Section headings |
| `--text-h3` | `1.5rem` (24 px) | 600 | 1.3 | `-0.005em` | Sub-section headings |
| `--text-h4` | `1.25rem` (20 px) | 600 | 1.35 | `0` | Card titles, widget headings |
| `--text-h5` | `1.125rem` (18 px) | 600 | 1.4 | `0` | Minor headings |
| `--text-h6` | `1rem` (16 px) | 600 | 1.4 | `0.01em` | Overlines, label headings |
| `--text-body-lg` | `1.125rem` (18 px) | 400 | 1.6 | `0` | Lead paragraphs |
| `--text-body` | `1rem` (16 px) | 400 | 1.6 | `0` | Default body text |
| `--text-body-sm` | `0.875rem` (14 px) | 400 | 1.5 | `0.005em` | Secondary info, table cells |
| `--text-caption` | `0.75rem` (12 px) | 500 | 1.5 | `0.02em` | Metadata, timestamps, fine print |
| `--text-button` | `0.875rem` (14 px) | 600 | 1 | `0.03em` | Button labels |
| `--text-input` | `1rem` (16 px) | 400 | 1.5 | `0` | Input field text |
| `--text-overline` | `0.75rem` (12 px) | 700 | 1.5 | `0.08em` | Overlines (uppercase) |

### 6.3 Text Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--text-primary` | `var(--neutral-800)` | Primary body text |
| `--text-secondary` | `var(--neutral-500)` | Captions, metadata |
| `--text-muted` | `var(--neutral-400)` | Placeholders, hints |
| `--text-inverse` | `var(--neutral-0)` | Text on dark / gradient backgrounds |
| `--text-link` | `var(--color-teal)` | Hyperlinks |
| `--text-link-hover` | `var(--color-teal-700)` | Hovered hyperlinks |

---

## 7. Spacing & Sizing

### 7.1 8-Point Grid

| Token | Value |
|-------|-------|
| `--space-0` | `0` |
| `--space-0.5` | `2px` |
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-8` | `32px` |
| `--space-10` | `40px` |
| `--space-12` | `48px` |
| `--space-16` | `64px` |
| `--space-20` | `80px` |
| `--space-24` | `96px` |
| `--space-32` | `128px` |

### 7.2 Container Max-Widths

| Token | Value | Usage |
|-------|-------|-------|
| `--container-sm` | `640px` | Narrow content (auth forms, etc.) |
| `--container-md` | `768px` | Medium content |
| `--container-lg` | `1024px` | Standard page content |
| `--container-xl` | `1280px` | Wide layouts (product grid) |
| `--container-2xl` | `1440px` | Full-width max constraint |

Container horizontal padding: `var(--space-4)` on mobile, `var(--space-6)` on tablet, `var(--space-8)` on desktop.

---

## 8. Responsive Breakpoints

| Token | Range | Target |
|-------|-------|--------|
| `--bp-mobile` | `0 – 640px` | Phones, small devices |
| `--bp-tablet` | `641 – 1024px` | Tablets, small laptops |
| `--bp-desktop` | `1025 – 1440px` | Standard desktops |
| `--bp-wide` | `1441px +` | Large / ultra-wide monitors |

```css
/* Usage */
@media (min-width: 641px)  { /* tablet  */ }
@media (min-width: 1025px) { /* desktop */ }
@media (min-width: 1441px) { /* wide    */ }
```

---

## 9. Component Specifications

### 9.1 Buttons

#### Primary CTA Button

| Property | Value |
|----------|-------|
| Background | `var(--gradient-primary)` |
| Color | `var(--neutral-0)` |
| Font | `var(--text-button)`, weight 600, uppercase tracking `0.03em` |
| Padding | `14px 32px` |
| Border Radius | `var(--radius-md)` |
| Shadow | `var(--shadow-xs)` |
| Hover | `var(--gradient-hover)`, `translateY(-2px)`, `var(--shadow-md)`, shimmer overlay |
| Active | `translateY(0)`, `var(--shadow-xs)` |
| Disabled | 50 % opacity, `cursor: not-allowed` |
| Transition | `all 0.25s cubic-bezier(0.4, 0, 0.2, 1)` |

**Shimmer Effect** (hover pseudo-element):

```css
.btn-primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 25%,
    rgba(255, 255, 255, 0.25) 50%,
    transparent 75%
  );
  transform: translateX(-100%);
  transition: transform 0.6s ease;
}
.btn-primary:hover::after {
  transform: translateX(100%);
}
```

#### Secondary Button (Ghost / Outline)

| Property | Value |
|----------|-------|
| Background | `transparent` |
| Border | `1.5px solid var(--color-navy)` |
| Color | `var(--color-navy)` |
| Padding | `12px 28px` |
| Border Radius | `var(--radius-md)` |
| Hover | Background `var(--color-navy-50)`, border `var(--color-navy-700)` |
| Active | Background `var(--color-navy-100)` |
| Transition | `all 0.2s ease` |

#### Teal Action Button (Inline)

| Property | Value |
|----------|-------|
| Background | `var(--color-teal)` |
| Color | `var(--neutral-0)` |
| Padding | `8px 18px` |
| Font Size | `var(--text-body-sm)` |
| Border Radius | `var(--radius-md)` |
| Hover | Background `var(--color-teal-700)`, `translateY(-1px)` |
| Active | Background `var(--color-teal-900)` |

#### Button Sizes

| Size | Padding | Font Size |
|------|---------|-----------|
| Small | `8px 16px` | `0.75rem` |
| Medium (default) | `12px 28px` | `0.875rem` |
| Large | `16px 36px` | `1rem` |

### 9.2 Cards

| Property | Value |
|----------|-------|
| Background | `var(--glass-standard-bg)` with `backdrop-filter: blur(var(--glass-standard-blur))` |
| Border | `var(--glass-standard-border)` |
| Border Radius | `var(--radius-lg)` |
| Shadow | `var(--shadow-xs)` |
| Padding | `var(--space-6)` |
| Hover | `var(--shadow-md)`, `translateY(-4px)` |
| Transition | `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` |

**Product Card additional specs**:

| Element | Spec |
|---------|------|
| Image container | `aspect-ratio: 1 / 1`, `overflow: hidden`, `border-radius: var(--radius-lg) var(--radius-lg) 0 0` |
| Image hover | `transform: scale(1.05)`, `transition: 0.4s ease` |
| Title | `--text-body`, weight 600, 2-line clamp |
| Price | `--text-h5`, weight 700, `color: var(--color-navy)` |
| Bulk indicator | `--text-caption`, weight 500, `color: var(--color-teal)` |
| Quick-add button | Teal Action Button, positioned at card bottom |
| Favorite icon | Top-right absolute, `28px` circle, glass-light background |
| Stock badge | Inline badge, positioned top-left on image |

### 9.3 Badges & Pills

| Property | Value |
|----------|-------|
| Background | `var(--glass-light-bg)` with `backdrop-filter: blur(var(--glass-light-blur))` |
| Border | `var(--glass-light-border)` |
| Border Radius | `var(--radius-full)` |
| Padding | `4px 12px` |
| Font | `var(--text-caption)`, weight 600 |
| Transition | `all 0.2s ease` |

**Status Variants**:

| Variant | Background | Text Color | Border |
|---------|------------|------------|--------|
| Default | glass-light | `--neutral-600` | glass-light-border |
| Success | `rgba(16, 185, 129, 0.12)` | `--color-success-dark` | `1px solid rgba(16, 185, 129, 0.25)` |
| Warning | `rgba(245, 158, 11, 0.12)` | `--color-warning-dark` | `1px solid rgba(245, 158, 11, 0.25)` |
| Error | `rgba(239, 68, 68, 0.12)` | `--color-error-dark` | `1px solid rgba(239, 68, 68, 0.25)` |
| Info | `rgba(6, 148, 162, 0.12)` | `--color-info-dark` | `1px solid rgba(6, 148, 162, 0.25)` |
| Pro | `var(--gradient-primary)` | `--neutral-0` | none |

### 9.4 Form Inputs

| Property | Value |
|----------|-------|
| Height | `48px` |
| Padding | `12px 16px` |
| Background | `var(--neutral-0)` |
| Border | `1.5px solid var(--neutral-200)` |
| Border Radius | `var(--radius-md)` |
| Font | `var(--text-input)` |
| Color | `var(--text-primary)` |
| Placeholder Color | `var(--text-muted)` |
| Focus Border | `var(--color-teal)` |
| Focus Shadow | `0 0 0 3px rgba(6, 148, 162, 0.15)` |
| Error Border | `var(--color-error)` |
| Error Shadow | `0 0 0 3px rgba(239, 68, 68, 0.12)` |
| Disabled | Background `var(--neutral-100)`, opacity 0.6 |
| Transition | `border-color 0.2s ease, box-shadow 0.2s ease` |

**Label**: `--text-body-sm`, weight 500, `color: var(--text-primary)`, margin-bottom `var(--space-1)`.

**Helper / Error text**: `--text-caption`, color `--text-secondary` (helper) or `--color-error` (error), margin-top `var(--space-1)`.

---

## 10. Layout Architecture

### 10.1 Navigation Header

```
┌─────────────────────────────────────────────────────────────────────┐
│ [Logo]    [Categories ▼] [Products] [Pro Plan] [About] │ 🔍 👤 🛒 │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Position | `position: sticky; top: 0; z-index: var(--z-sticky)` |
| Height | `72px` desktop, `60px` mobile |
| Background | `var(--glass-standard-bg)` with `backdrop-filter: blur(var(--glass-standard-blur))` |
| Border Bottom | `1px solid var(--neutral-200)` |
| Shadow | `var(--shadow-sm)` |
| Max Width | Full viewport width |
| Content Max Width | `var(--container-2xl)` centered |
| Padding | `0 var(--space-8)` desktop, `0 var(--space-4)` mobile |

**Logo**: Left-aligned, max-height `40px`.

**Navigation Links**: Center-aligned, `--text-body-sm`, weight 500, `color: var(--neutral-700)`. Hover: `color: var(--color-teal)`. Active: `color: var(--color-teal)`, underline indicator `2px` teal.

**Category Dropdown**: Triggered on hover/click, uses heavy glass. Mega-menu style for desktop with category images and sub-links.

**Search Bar**: Expandable on click (desktop). Full-width on mobile. Glass-standard input with teal focus.

**Right Icons**: Account, Cart (with badge counter). Icon size `24px`, `color: var(--neutral-700)`, hover teal.

**Mobile Menu**: Hamburger icon (3-line, `24px`). Off-canvas drawer from left, full-height, glass-heavy background. Accordion for category sub-items.

### 10.2 Footer

```
┌─────────────────────────────────────────────────────────────────────┐
│ Company Info   │ Quick Links   │ Categories    │ Newsletter Signup  │
│ Logo + desc    │ About         │ Housekeeping  │ Email input + CTA  │
│                │ Services      │ Chemicals     │                    │
│ Social Icons   │ Contact       │ Stationery    │ Trust badges       │
│                │ Pro Plan      │ Pantry        │                    │
├─────────────────────────────────────────────────────────────────────┤
│ © 2026 PrimeServe │ Terms │ Privacy │ Shipping Policy │              │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| Background | `var(--color-navy-900)` |
| Text Color | `rgba(255, 255, 255, 0.7)` |
| Link Hover | `var(--neutral-0)` |
| Heading Color | `var(--neutral-0)` |
| Padding | `var(--space-16) 0 var(--space-8)` |
| Grid | 4 columns on desktop, 2 on tablet, 1 on mobile |
| Bottom Bar | `border-top: 1px solid rgba(255, 255, 255, 0.1)`, padding-top `var(--space-6)` |
| Social Icons | `24px`, `color: rgba(255, 255, 255, 0.5)`, hover `var(--color-teal-100)` |
| Newsletter Input | Dark-themed input, teal CTA button |

### 10.3 Page Layouts

#### Hero Section

| Property | Value |
|----------|-------|
| Background | `var(--gradient-primary)` with pattern overlay |
| Min Height | `520px` desktop, `400px` mobile |
| Text Color | `var(--neutral-0)` |
| Headline | `--text-display` (desktop), `--text-h1` (mobile) |
| CTA Area | Primary + Secondary buttons side by side |
| Trust Badges | Row of glass-light badges below CTA |
| Image | Right-side product collage or illustration (desktop), hidden mobile |

#### Product Grid

| Property | Value |
|----------|-------|
| Layout | CSS Grid |
| Columns | 4 on desktop, 3 on tablet, 2 on mobile |
| Gap | `var(--space-6)` |
| Card | Product Card spec (§ 9.2) |

#### Sidebar Filters (Category Page)

| Property | Value |
|----------|-------|
| Width | `280px` fixed on desktop |
| Position | Sticky, top offset = navbar height + `var(--space-4)` |
| Background | `var(--neutral-0)` |
| Sections | Collapsible filter groups with smooth accordion |
| Mobile | Slide-out drawer from bottom or left, heavy glass |
| Active Filters | Chips row above product grid, teal background |

#### Checkout Progress Indicator

```
 ① Shipping  ——→  ② Delivery  ——→  ③ Payment  ——→  ④ Review
   (active)        (upcoming)       (upcoming)      (upcoming)
```

| State | Style |
|-------|-------|
| Completed | Circle fill `var(--color-teal)`, white checkmark, connector line teal |
| Active | Circle fill `var(--color-navy)`, white number, pulse animation |
| Upcoming | Circle border `var(--neutral-300)`, grey number, connector line grey |
| Connector | `2px` line between circles |

---

## 11. Z-Index Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--z-base` | `0` | Default stacking |
| `--z-raised` | `10` | Slightly elevated elements |
| `--z-dropdown` | `100` | Dropdown menus |
| `--z-sticky` | `200` | Sticky header, filter sidebar |
| `--z-overlay` | `300` | Page overlays, backdrops |
| `--z-modal` | `400` | Modal dialogs |
| `--z-popover` | `500` | Popovers, tooltips |
| `--z-toast` | `600` | Toast notifications |
| `--z-loading` | `700` | Full-page loading overlays |
| `--z-max` | `9999` | Emergency / debug overlays |

---

## 12. Effects & Animations

### 12.1 Transition Defaults

```css
--ease-default: cubic-bezier(0.4, 0, 0.2, 1);   /* Standard ease       */
--ease-in:      cubic-bezier(0.4, 0, 1, 1);       /* Accelerate          */
--ease-out:     cubic-bezier(0, 0, 0.2, 1);       /* Decelerate          */
--ease-bounce:  cubic-bezier(0.34, 1.56, 0.64, 1);/* Overshoot / playful */

--duration-fast:   150ms;
--duration-normal: 250ms;
--duration-slow:   400ms;
--duration-slower:  600ms;
```

### 12.2 Entrance Animations

#### Fade-In Up (Page Loads & Scroll Reveals)

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp var(--duration-slow) var(--ease-out) both;
}
```

Staggered delay utility: `.delay-1` through `.delay-6` at `100ms` increments.

#### Fade-In (Subtle)

```css
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
```

#### Scale-In (Modals)

```css
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
```

#### Slide-In (Drawers / Mobile Menus)

```css
@keyframes slideInLeft {
  from { transform: translateX(-100%); }
  to   { transform: translateX(0);     }
}

@keyframes slideInBottom {
  from { transform: translateY(100%); }
  to   { transform: translateY(0);    }
}
```

### 12.3 Hover Effects

| Element | Effect |
|---------|--------|
| Cards | `translateY(-4px)`, shadow `--shadow-md`, `0.3s var(--ease-default)` |
| Buttons (Primary) | `translateY(-2px)`, shadow `--shadow-md`, shimmer overlay |
| Buttons (Secondary) | Background fill, border darken |
| Images (Product) | `scale(1.05)`, `0.4s ease` |
| Links | Color transition to teal, optional underline slide |
| Icons | `scale(1.1)`, color teal |

### 12.4 Loading States

#### Skeleton Screen

```css
@keyframes shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0;  }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--neutral-100) 25%,
    var(--neutral-200) 50%,
    var(--neutral-100) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite ease-in-out;
  border-radius: var(--radius-md);
}
```

Skeleton shapes: `skeleton-text`, `skeleton-image`, `skeleton-button`, `skeleton-avatar`.

#### Spinner

```css
@keyframes spin {
  to { transform: rotate(360deg); }
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid var(--neutral-200);
  border-top-color: var(--color-teal);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
```

---

## 13. Custom Scrollbar

```css
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}
::-webkit-scrollbar-track {
  background: var(--neutral-100);
}
::-webkit-scrollbar-thumb {
  background: var(--color-navy-200);
  border-radius: var(--radius-full);
}
::-webkit-scrollbar-thumb:hover {
  background: var(--color-navy);
}

/* Firefox */
* {
  scrollbar-width: thin;
  scrollbar-color: var(--color-navy-200) var(--neutral-100);
}
```

---

## 14. Accessibility

### 14.1 Color Contrast

All text / background pairs must meet WCAG AA minimum ratios:

| Pair | Ratio |
|------|-------|
| `--text-primary` on `--neutral-0` | ≥ 7 : 1 (AAA) |
| `--text-secondary` on `--neutral-0` | ≥ 4.5 : 1 (AA) |
| `--neutral-0` on `--color-navy` | ≥ 7 : 1 (AAA) |
| `--neutral-0` on `--color-teal` | ≥ 4.5 : 1 (AA) |

### 14.2 Focus Styles

```css
:focus-visible {
  outline: 2px solid var(--color-teal);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
```

All interactive elements (links, buttons, inputs, tabs) must display a visible focus ring when navigated via keyboard.

### 14.3 Keyboard Navigation

- Full tab order through all interactive controls
- `Esc` closes modals, dropdowns, and drawers
- Arrow keys for dropdown menus, carousel items, filter chips
- `Enter` / `Space` activates buttons and links

### 14.4 Screen Reader

- Semantic HTML5 elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- ARIA labels on icon-only buttons (cart, search, hamburger)
- `role="dialog"` and `aria-modal="true"` on modals
- `aria-live="polite"` for toast notifications and cart count updates
- `aria-expanded` on accordion triggers and dropdown toggles
- Skip-to-content link as first focusable element

### 14.5 Motion Preference

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 15. CSS Custom Properties — Full Token Map

Below is the consolidated `:root` block for implementation reference:

```css
:root {
  /* ── Brand Colors ─────────────────────────────── */
  --color-navy:       #1A365D;
  --color-navy-50:    #EBF0F7;
  --color-navy-100:   #C9D6E8;
  --color-navy-200:   #93ADC8;
  --color-navy-700:   #142B4D;
  --color-navy-900:   #0D1B30;

  --color-teal:       #0694A2;
  --color-teal-50:    #E6F7F8;
  --color-teal-100:   #B3E8EB;
  --color-teal-200:   #80D9DE;
  --color-teal-700:   #057A85;
  --color-teal-900:   #034E55;

  /* ── Semantic Colors ──────────────────────────── */
  --color-success:       #10B981;
  --color-success-light: #D1FAE5;
  --color-success-dark:  #059669;
  --color-warning:       #F59E0B;
  --color-warning-light: #FEF3C7;
  --color-warning-dark:  #D97706;
  --color-error:         #EF4444;
  --color-error-light:   #FEE2E2;
  --color-error-dark:    #DC2626;
  --color-info:          #0694A2;
  --color-info-light:    #E6F7F8;
  --color-info-dark:     #057A85;

  /* ── Neutrals ─────────────────────────────────── */
  --neutral-0:    #FFFFFF;
  --neutral-50:   #F9FAFB;
  --neutral-100:  #F3F4F6;
  --neutral-200:  #E5E7EB;
  --neutral-300:  #D1D5DB;
  --neutral-400:  #9CA3AF;
  --neutral-500:  #6B7280;
  --neutral-600:  #4B5563;
  --neutral-700:  #374151;
  --neutral-800:  #1F2937;
  --neutral-900:  #111827;

  /* ── Gradients ────────────────────────────────── */
  --gradient-primary: linear-gradient(135deg, #1A365D 0%, #0694A2 100%);
  --gradient-hover:   linear-gradient(135deg, #224775 0%, #08A8B8 100%);
  --gradient-subtle:  linear-gradient(135deg, rgba(26,54,93,0.08) 0%, rgba(6,148,162,0.08) 100%);

  /* ── Glass: Standard ──────────────────────────── */
  --glass-standard-bg:     rgba(255, 255, 255, 0.80);
  --glass-standard-blur:   16px;
  --glass-standard-border: 1px solid rgba(255, 255, 255, 0.30);
  --glass-standard-shadow: 0 4px 16px rgba(26, 54, 93, 0.08);

  /* ── Glass: Heavy ─────────────────────────────── */
  --glass-heavy-bg:     rgba(255, 255, 255, 0.88);
  --glass-heavy-blur:   24px;
  --glass-heavy-border: 1px solid rgba(255, 255, 255, 0.40);
  --glass-heavy-shadow: 0 8px 32px rgba(26, 54, 93, 0.15);

  /* ── Glass: Light ─────────────────────────────── */
  --glass-light-bg:     rgba(255, 255, 255, 0.60);
  --glass-light-blur:   10px;
  --glass-light-border: 1px solid rgba(255, 255, 255, 0.20);
  --glass-light-shadow: 0 2px 8px rgba(26, 54, 93, 0.05);

  /* ── Shadows ──────────────────────────────────── */
  --shadow-xs: 0 1px 2px rgba(26, 54, 93, 0.05);
  --shadow-sm: 0 2px 6px rgba(26, 54, 93, 0.08);
  --shadow-md: 0 4px 16px rgba(26, 54, 93, 0.10);
  --shadow-lg: 0 8px 24px rgba(26, 54, 93, 0.14);
  --shadow-xl: 0 16px 48px rgba(26, 54, 93, 0.18);

  /* ── Border Radius ────────────────────────────── */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  24px;
  --radius-full: 9999px;

  /* ── Typography ───────────────────────────────── */
  --font-primary: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

  --text-display:  3.5rem;
  --text-h1:       2.5rem;
  --text-h2:       2rem;
  --text-h3:       1.5rem;
  --text-h4:       1.25rem;
  --text-h5:       1.125rem;
  --text-h6:       1rem;
  --text-body-lg:  1.125rem;
  --text-body:     1rem;
  --text-body-sm:  0.875rem;
  --text-caption:  0.75rem;
  --text-button:   0.875rem;
  --text-input:    1rem;
  --text-overline: 0.75rem;

  /* ── Text Colors ──────────────────────────────── */
  --text-primary:    var(--neutral-800);
  --text-secondary:  var(--neutral-500);
  --text-muted:      var(--neutral-400);
  --text-inverse:    var(--neutral-0);
  --text-link:       var(--color-teal);
  --text-link-hover: var(--color-teal-700);

  /* ── Spacing ──────────────────────────────────── */
  --space-0:   0;
  --space-0-5: 2px;
  --space-1:   4px;
  --space-2:   8px;
  --space-3:   12px;
  --space-4:   16px;
  --space-5:   20px;
  --space-6:   24px;
  --space-8:   32px;
  --space-10:  40px;
  --space-12:  48px;
  --space-16:  64px;
  --space-20:  80px;
  --space-24:  96px;
  --space-32:  128px;

  /* ── Containers ───────────────────────────────── */
  --container-sm:  640px;
  --container-md:  768px;
  --container-lg:  1024px;
  --container-xl:  1280px;
  --container-2xl: 1440px;

  /* ── Z-Index ──────────────────────────────────── */
  --z-base:     0;
  --z-raised:   10;
  --z-dropdown: 100;
  --z-sticky:   200;
  --z-overlay:  300;
  --z-modal:    400;
  --z-popover:  500;
  --z-toast:    600;
  --z-loading:  700;
  --z-max:      9999;

  /* ── Transitions ──────────────────────────────── */
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in:      cubic-bezier(0.4, 0, 1, 1);
  --ease-out:     cubic-bezier(0, 0, 0.2, 1);
  --ease-bounce:  cubic-bezier(0.34, 1.56, 0.64, 1);

  --duration-fast:   150ms;
  --duration-normal: 250ms;
  --duration-slow:   400ms;
  --duration-slower: 600ms;
}
```

---

## 16. Implementation Checklist (React + Vite)

### Design Tokens & Styles
- [ ] Create `src/styles/tokens.css` with all CSS custom properties (`:root` block)
- [ ] Create `src/styles/globals.css` with base resets, font import, scrollbar, animations
- [ ] Import Plus Jakarta Sans via Google Fonts in `index.html`
- [ ] Build glass utility classes (`.glass`, `.glass-heavy`, `.glass-light`)
- [ ] Build gradient text utility (`.gradient-text`)

### React UI Components (`src/components/ui/`)
- [ ] `<Button>` — React component with `variant` prop (primary, secondary, teal) and `size` prop
- [ ] `<Card>` — Glass container with hover elevation, used by ProductCard, CategoryCard, etc.
- [ ] `<Badge>` / `<Pill>` — Status variants via `status` prop (success, warning, error, info, pro)
- [ ] `<Input>` / `<Textarea>` / `<Select>` — Form components with focus/error states
- [ ] `<Skeleton>` — Loading placeholder component (text, image, button, avatar variants)
- [ ] `<Spinner>` — Inline loading spinner React component

### React Layout Components (`src/components/layout/`)
- [ ] `<Navbar>` — Sticky glass header with logo, nav links, search, cart icon, auth
- [ ] `<Footer>` — Navy background, multi-column, newsletter signup
- [ ] `<Container>` — Max-width wrapper with responsive padding
- [ ] `<PageLayout>` — Wraps `<Navbar>`, `<Outlet>` (React Router), `<Footer>`

### React Page Components (`src/pages/`)
- [ ] `<HomePage>` — Hero section with gradient overlay, category cards, featured products
- [ ] `<CategoryPage>` — Product grid with sidebar filter panel (desktop sticky + mobile drawer)
- [ ] `<ProductPage>` — PDP with image gallery, pricing table, reviews
- [ ] `<CartPage>` — Cart table with live recalculation
- [ ] `<CheckoutPage>` — Multi-step form with progress indicator

### Animations & Accessibility
- [ ] Implement entrance animations (fade-in-up, stagger) via CSS + React `useEffect`
- [ ] Implement custom scrollbar styling
- [ ] Set up `:focus-visible` styles and keyboard navigation
- [ ] Add `prefers-reduced-motion` media query
- [ ] Validate WCAG AA contrast ratios for all color pairs
