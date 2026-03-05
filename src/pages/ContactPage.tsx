import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle, Send } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import './ContactPage.css';

export function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: '', company: '', email: '', phone: '', subject: '', message: '',
    });

    const update = (field: string, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock submit
        setSubmitted(true);
    };

    return (
        <div className="contact-page">
            {/* Breadcrumb */}
            <Breadcrumb items={[{ label: 'Contact Us' }]} />

            {/* Hero */}
            <div className="contact-hero">
                <h1>Get in Touch</h1>
                <p>Have questions about bulk orders, credit terms, or our Pro Plan? We'd love to hear from you.</p>
            </div>

            {/* Grid */}
            <div className="contact-grid">
                {/* Form */}
                <div className="contact-form-card">
                    {submitted ? (
                        <div className="contact-form__success">
                            <div className="contact-form__success-icon">
                                <CheckCircle size={28} />
                            </div>
                            <h3>Message Sent!</h3>
                            <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                        </div>
                    ) : (
                        <>
                            <h2>Send us a Message</h2>
                            <p>Fill out the form below and we'll respond as soon as possible.</p>
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="contact-form__row">
                                    <div className="contact-form__group">
                                        <label className="contact-form__label" htmlFor="contact-name">Full Name *</label>
                                        <input id="contact-name" type="text" className="contact-form__input" required
                                            placeholder="John Doe" value={form.name} onChange={(e) => update('name', e.target.value)} />
                                    </div>
                                    <div className="contact-form__group">
                                        <label className="contact-form__label" htmlFor="contact-company">Company</label>
                                        <input id="contact-company" type="text" className="contact-form__input"
                                            placeholder="Acme Corp" value={form.company} onChange={(e) => update('company', e.target.value)} />
                                    </div>
                                </div>

                                <div className="contact-form__row">
                                    <div className="contact-form__group">
                                        <label className="contact-form__label" htmlFor="contact-email">Email *</label>
                                        <input id="contact-email" type="email" className="contact-form__input" required
                                            placeholder="you@company.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
                                    </div>
                                    <div className="contact-form__group">
                                        <label className="contact-form__label" htmlFor="contact-phone">Phone</label>
                                        <input id="contact-phone" type="tel" className="contact-form__input"
                                            placeholder="+91 98765 43210" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                                    </div>
                                </div>

                                <div className="contact-form__group">
                                    <label className="contact-form__label" htmlFor="contact-subject">Subject *</label>
                                    <select id="contact-subject" className="contact-form__select" required
                                        value={form.subject} onChange={(e) => update('subject', e.target.value)}>
                                        <option value="">Select a topic</option>
                                        <option value="bulk-order">Bulk Order Inquiry</option>
                                        <option value="credit-terms">Credit Terms</option>
                                        <option value="pro-plan">Pro Plan</option>
                                        <option value="product-query">Product Query</option>
                                        <option value="partnership">Partnership Opportunity</option>
                                        <option value="support">Technical Support</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div className="contact-form__group">
                                    <label className="contact-form__label" htmlFor="contact-message">Message *</label>
                                    <textarea id="contact-message" className="contact-form__textarea" required
                                        placeholder="Tell us about your requirements…" rows={5}
                                        value={form.message} onChange={(e) => update('message', e.target.value)} />
                                </div>

                                <button type="submit" className="contact-form__submit">
                                    <Send size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                                    Send Message
                                </button>
                            </form>
                        </>
                    )}
                </div>

                {/* Contact Info */}
                <div className="contact-info">
                    <div className="contact-info-card">
                        <div className="contact-info-card__icon"><MapPin size={20} /></div>
                        <div className="contact-info-card__content">
                            <h3>Office Address</h3>
                            <p>PrimeServe HQ, Halasuru Jogupalya
                                <br />
                                Bangalore 560008
                            </p>
                        </div>
                    </div>

                    <div className="contact-info-card">
                        <div className="contact-info-card__icon"><Phone size={20} /></div>
                        <div className="contact-info-card__content">
                            <h3>Phone</h3>
                            <p><a href="tel:+919876543210">+91 98765 43210</a><br />
                                <a href="tel:+911800000000">1800-000-0000</a> (Toll Free)</p>
                        </div>
                    </div>

                    <div className="contact-info-card">
                        <div className="contact-info-card__icon"><Mail size={20} /></div>
                        <div className="contact-info-card__content">
                            <h3>Email</h3>
                            <p><a href="mailto:hello@primeserve.in">hello@primeserve.in</a><br />
                                <a href="mailto:support@primeserve.in">support@primeserve.in</a></p>
                        </div>
                    </div>

                    <div className="contact-info-card">
                        <div className="contact-info-card__icon"><Clock size={20} /></div>
                        <div className="contact-info-card__content">
                            <h3>Business Hours</h3>
                            <p>Monday – Friday: 9:00 AM – 6:00 PM<br />
                                Saturday: 10:00 AM – 2:00 PM<br />
                                Sunday: Closed</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
