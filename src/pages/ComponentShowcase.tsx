import { useState } from 'react';
import { Button, Card, Badge, Input, Skeleton, Spinner, Container } from '../components/ui';
import { ShoppingCart, ArrowRight, Star, Check, AlertTriangle, Info, Zap } from 'lucide-react';
import './ComponentShowcase.css';

export function ComponentShowcase() {
    const [inputValue, setInputValue] = useState('');
    const [errorInput, setErrorInput] = useState('');

    return (
        <div className="showcase">
            <Container maxWidth="xl">
                {/* ── Header ────────────────────────────────── */}
                <header className="showcase__header">
                    <h1 className="showcase__title">
                        <span className="gradient-text">PrimeServe</span> Design System
                    </h1>
                    <p className="showcase__subtitle">
                        Component library — Day 1–2 deliverable
                    </p>
                </header>

                {/* ── Buttons ───────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up">
                    <h2 className="showcase__section-title">Buttons</h2>

                    <div className="showcase__group">
                        <h3 className="showcase__group-title">Primary (Gradient + Shimmer)</h3>
                        <div className="showcase__row">
                            <Button size="sm">Small</Button>
                            <Button size="md">Medium</Button>
                            <Button size="lg">Large</Button>
                            <Button size="md" disabled>Disabled</Button>
                        </div>
                        <div className="showcase__row">
                            <Button icon={<ShoppingCart />}>Add to Cart</Button>
                            <Button icon={<ArrowRight />} iconPosition="right">Browse Products</Button>
                        </div>
                    </div>

                    <div className="showcase__group">
                        <h3 className="showcase__group-title">Secondary (Ghost / Outline)</h3>
                        <div className="showcase__row">
                            <Button variant="secondary" size="sm">Small</Button>
                            <Button variant="secondary" size="md">Medium</Button>
                            <Button variant="secondary" size="lg">Large</Button>
                            <Button variant="secondary" disabled>Disabled</Button>
                        </div>
                    </div>

                    <div className="showcase__group">
                        <h3 className="showcase__group-title">Teal (Inline Action)</h3>
                        <div className="showcase__row">
                            <Button variant="teal" size="sm">Quick Add</Button>
                            <Button variant="teal" size="md">Add to Cart</Button>
                            <Button variant="teal" size="lg">Explore Category</Button>
                        </div>
                    </div>
                </section>

                {/* ── Cards ──────────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up delay-1">
                    <h2 className="showcase__section-title">Cards</h2>
                    <div className="showcase__card-grid">
                        <Card>
                            <h3 style={{ color: 'var(--color-navy-700)', marginBottom: 'var(--space-2)' }}>
                                Standard Card
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>
                                Glass effect with hover elevation. Try hovering over this card to see the lift effect.
                            </p>
                        </Card>
                        <Card>
                            <h3 style={{ color: 'var(--color-navy-700)', marginBottom: 'var(--space-2)' }}>
                                Product Card
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>
                                Perfect for product listings, category displays, and feature highlights.
                            </p>
                        </Card>
                        <Card hoverable={false}>
                            <h3 style={{ color: 'var(--color-navy-700)', marginBottom: 'var(--space-2)' }}>
                                Static Card
                            </h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>
                                No hover effect — useful for static content containers.
                            </p>
                        </Card>
                    </div>
                </section>

                {/* ── Badges ─────────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up delay-2">
                    <h2 className="showcase__section-title">Badges</h2>
                    <div className="showcase__row">
                        <Badge>Default</Badge>
                        <Badge variant="success" icon={<Check size={12} />}>In Stock</Badge>
                        <Badge variant="warning" icon={<AlertTriangle size={12} />}>Low Stock</Badge>
                        <Badge variant="error">Out of Stock</Badge>
                        <Badge variant="info" icon={<Info size={12} />}>New Arrival</Badge>
                        <Badge variant="pro" icon={<Zap size={12} />}>PRO</Badge>
                    </div>
                </section>

                {/* ── Inputs ─────────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up delay-3">
                    <h2 className="showcase__section-title">Form Inputs</h2>
                    <div className="showcase__input-grid">
                        <Input
                            label="Company Name"
                            placeholder="Enter your company name"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            helperText="Your registered business name"
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="you@company.com"
                            required
                        />
                        <Input
                            label="GST Number"
                            placeholder="22AAAAA0000A1Z5"
                            error={errorInput || undefined}
                            value={errorInput}
                            onChange={(e) => setErrorInput(e.target.value)}
                            helperText={!errorInput ? 'Type something then clear to see error' : undefined}
                        />
                        <Input
                            label="Disabled Field"
                            placeholder="Cannot edit"
                            disabled
                        />
                    </div>
                </section>

                {/* ── Skeletons ──────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up delay-4">
                    <h2 className="showcase__section-title">Loading Skeletons</h2>
                    <div className="showcase__skeleton-grid">
                        <div className="showcase__skeleton-group">
                            <h4 style={{ marginBottom: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>Text</h4>
                            <Skeleton variant="text" width="100%" />
                            <Skeleton variant="text" width="80%" />
                            <Skeleton variant="text-sm" width="60%" />
                        </div>
                        <div className="showcase__skeleton-group">
                            <h4 style={{ marginBottom: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>Image</h4>
                            <Skeleton variant="image" width={200} />
                        </div>
                        <div className="showcase__skeleton-group">
                            <h4 style={{ marginBottom: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>Button</h4>
                            <Skeleton variant="button" width={160} />
                        </div>
                        <div className="showcase__skeleton-group">
                            <h4 style={{ marginBottom: 'var(--space-3)', color: 'var(--text-secondary)', fontSize: 'var(--text-body-sm)' }}>Avatar</h4>
                            <Skeleton variant="avatar" width={48} height={48} />
                        </div>
                    </div>
                </section>

                {/* ── Spinners ───────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up delay-5">
                    <h2 className="showcase__section-title">Spinners</h2>
                    <div className="showcase__row" style={{ alignItems: 'center' }}>
                        <div style={{ textAlign: 'center' }}>
                            <Spinner size="sm" />
                            <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-caption)', color: 'var(--text-secondary)' }}>Small</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <Spinner size="md" />
                            <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-caption)', color: 'var(--text-secondary)' }}>Medium</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <Spinner size="lg" />
                            <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-caption)', color: 'var(--text-secondary)' }}>Large</p>
                        </div>
                    </div>
                </section>

                {/* ── Glass Utilities ────────────────────────── */}
                <section className="showcase__section animate-fade-in-up delay-6">
                    <h2 className="showcase__section-title">Glass Utilities</h2>
                    <div className="showcase__glass-demo">
                        <div className="showcase__glass-bg">
                            <div className="glass showcase__glass-card">
                                <h4 style={{ color: 'var(--color-navy-700)', marginBottom: 'var(--space-1)' }}>.glass</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-caption)' }}>Standard — 80% white, 16px blur</p>
                            </div>
                            <div className="glass-heavy showcase__glass-card">
                                <h4 style={{ color: 'var(--color-navy-700)', marginBottom: 'var(--space-1)' }}>.glass-heavy</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-caption)' }}>Heavy — 88% white, 24px blur</p>
                            </div>
                            <div className="glass-light showcase__glass-card">
                                <h4 style={{ color: 'var(--color-navy-700)', marginBottom: 'var(--space-1)' }}>.glass-light</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-caption)' }}>Light — 60% white, 10px blur</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Color Palette ──────────────────────────── */}
                <section className="showcase__section animate-fade-in-up">
                    <h2 className="showcase__section-title">Color Palette</h2>
                    <div className="showcase__colors">
                        <div className="showcase__color-group">
                            <h4 style={{ marginBottom: 'var(--space-3)' }}>Navy</h4>
                            <div className="showcase__swatch" style={{ background: 'var(--color-navy-50)' }}><span>50</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-navy-100)' }}><span>100</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-navy-200)' }}><span>200</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-navy)', color: '#fff' }}><span>500</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-navy-700)', color: '#fff' }}><span>700</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-navy-900)', color: '#fff' }}><span>900</span></div>
                        </div>
                        <div className="showcase__color-group">
                            <h4 style={{ marginBottom: 'var(--space-3)' }}>Teal</h4>
                            <div className="showcase__swatch" style={{ background: 'var(--color-teal-50)' }}><span>50</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-teal-100)' }}><span>100</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-teal-200)' }}><span>200</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-teal)', color: '#fff' }}><span>500</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-teal-700)', color: '#fff' }}><span>700</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-teal-900)', color: '#fff' }}><span>900</span></div>
                        </div>
                        <div className="showcase__color-group">
                            <h4 style={{ marginBottom: 'var(--space-3)' }}>Semantic</h4>
                            <div className="showcase__swatch" style={{ background: 'var(--color-success)', color: '#fff' }}><span>Success</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-warning)', color: '#fff' }}><span>Warning</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-error)', color: '#fff' }}><span>Error</span></div>
                            <div className="showcase__swatch" style={{ background: 'var(--color-info)', color: '#fff' }}><span>Info</span></div>
                        </div>
                    </div>
                </section>

                {/* ── Typography ─────────────────────────────── */}
                <section className="showcase__section animate-fade-in-up">
                    <h2 className="showcase__section-title">Typography</h2>
                    <div className="showcase__typography">
                        <p style={{ fontSize: 'var(--text-display)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--color-navy-700)' }}>Display (3.5rem)</p>
                        <p style={{ fontSize: 'var(--text-h1)', fontWeight: 700, lineHeight: 1.2, color: 'var(--color-navy-700)' }}>Heading 1 (2.5rem)</p>
                        <p style={{ fontSize: 'var(--text-h2)', fontWeight: 700, lineHeight: 1.25, color: 'var(--color-navy-700)' }}>Heading 2 (2rem)</p>
                        <p style={{ fontSize: 'var(--text-h3)', fontWeight: 600, lineHeight: 1.3, color: 'var(--color-navy-700)' }}>Heading 3 (1.5rem)</p>
                        <p style={{ fontSize: 'var(--text-h4)', fontWeight: 600, lineHeight: 1.35, color: 'var(--color-navy-700)' }}>Heading 4 (1.25rem)</p>
                        <p style={{ fontSize: 'var(--text-body-lg)', lineHeight: 1.6 }}>Body Large — Lead paragraphs and important text (1.125rem)</p>
                        <p style={{ fontSize: 'var(--text-body)', lineHeight: 1.6 }}>Body — Default paragraph text used throughout the application (1rem)</p>
                        <p style={{ fontSize: 'var(--text-body-sm)', lineHeight: 1.5, color: 'var(--text-secondary)' }}>Body Small — Secondary information and table cells (0.875rem)</p>
                        <p style={{ fontSize: 'var(--text-caption)', fontWeight: 500, lineHeight: 1.5, color: 'var(--text-secondary)' }}>Caption — Metadata, timestamps, fine print (0.75rem)</p>
                    </div>
                </section>

                <Star size={0} className="sr-only" />
            </Container>
        </div>
    );
}
