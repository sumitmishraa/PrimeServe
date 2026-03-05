import { useState } from 'react';
import { FileText, CheckCircle, Phone, Mail } from 'lucide-react';
import './CreditApplicationPage.css';

interface FormData {
    companyName: string;
    contactPerson: string;
    email: string;
    phone: string;
    gstNumber: string;
    panNumber: string;
    companyAddress: string;
    city: string;
    state: string;
    pincode: string;
    annualTurnover: string;
    creditRequired: string;
    additionalNotes: string;
}

const INITIAL_FORM: FormData = {
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    gstNumber: '',
    panNumber: '',
    companyAddress: '',
    city: '',
    state: '',
    pincode: '',
    annualTurnover: '',
    creditRequired: '',
    additionalNotes: '',
};

export function CreditApplicationPage() {
    const [form, setForm] = useState<FormData>(INITIAL_FORM);
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="credit-app">
                <div className="credit-app__success">
                    <CheckCircle size={56} className="credit-app__success-icon" />
                    <h1>Application Submitted!</h1>
                    <p>
                        Thank you for applying for PrimeServe credit terms. Our team will review
                        your application and get back to you within <strong>24–48 business hours</strong>.
                    </p>
                    <p className="credit-app__success-ref">
                        Reference ID: <strong>CR-{Date.now().toString().slice(-8)}</strong>
                    </p>
                    <div className="credit-app__support-box">
                        <h3>Need Help?</h3>
                        <p>If you have any questions about your application, reach out to our team:</p>
                        <div className="credit-app__support-links">
                            <a href="tel:+919876543210">
                                <Phone size={16} /> +91 98765 43210
                            </a>
                            <a href="mailto:credit@primeserve.in">
                                <Mail size={16} /> credit@primeserve.in
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="credit-app">
            {/* Hero */}
            <section className="credit-app__hero">
                <FileText size={32} className="credit-app__hero-icon" />
                <h1>Apply for Credit Terms</h1>
                <p>
                    Fill in your business details below and our team will set up
                    your credit line within 24–48 business hours.
                </p>
            </section>

            {/* Form */}
            <section className="credit-app__form-section">
                <form className="credit-app__form" onSubmit={handleSubmit}>
                    {/* Company Details */}
                    <h2 className="credit-app__form-heading">Company Details</h2>
                    <div className="credit-app__form-grid">
                        <div className="credit-app__field">
                            <label htmlFor="companyName">Company Name *</label>
                            <input
                                id="companyName" name="companyName" type="text" required
                                placeholder="e.g. ABC Enterprises Pvt. Ltd."
                                value={form.companyName} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="contactPerson">Contact Person *</label>
                            <input
                                id="contactPerson" name="contactPerson" type="text" required
                                placeholder="Full name"
                                value={form.contactPerson} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="email">Business Email *</label>
                            <input
                                id="email" name="email" type="email" required
                                placeholder="you@company.com"
                                value={form.email} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="phone">Phone Number *</label>
                            <input
                                id="phone" name="phone" type="tel" required
                                placeholder="+91 XXXXX XXXXX"
                                value={form.phone} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="gstNumber">GST Number *</label>
                            <input
                                id="gstNumber" name="gstNumber" type="text" required
                                placeholder="e.g. 29ABCDE1234F1Z5"
                                value={form.gstNumber} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="panNumber">Company PAN *</label>
                            <input
                                id="panNumber" name="panNumber" type="text" required
                                placeholder="e.g. ABCDE1234F"
                                value={form.panNumber} onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Address */}
                    <h2 className="credit-app__form-heading">Business Address</h2>
                    <div className="credit-app__form-grid">
                        <div className="credit-app__field credit-app__field--full">
                            <label htmlFor="companyAddress">Address *</label>
                            <input
                                id="companyAddress" name="companyAddress" type="text" required
                                placeholder="Street address, building, floor"
                                value={form.companyAddress} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="city">City *</label>
                            <input
                                id="city" name="city" type="text" required
                                placeholder="e.g. Bangalore"
                                value={form.city} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="state">State *</label>
                            <input
                                id="state" name="state" type="text" required
                                placeholder="e.g. Karnataka"
                                value={form.state} onChange={handleChange}
                            />
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="pincode">Pincode *</label>
                            <input
                                id="pincode" name="pincode" type="text" required
                                placeholder="e.g. 560008"
                                value={form.pincode} onChange={handleChange}
                            />
                        </div>
                    </div>

                    {/* Credit Requirements */}
                    <h2 className="credit-app__form-heading">Credit Requirements</h2>
                    <div className="credit-app__form-grid">
                        <div className="credit-app__field">
                            <label htmlFor="annualTurnover">Annual Turnover</label>
                            <select id="annualTurnover" name="annualTurnover" value={form.annualTurnover} onChange={handleChange}>
                                <option value="">Select range</option>
                                <option value="below-25l">Below ₹25 Lakh</option>
                                <option value="25l-1cr">₹25 Lakh – ₹1 Crore</option>
                                <option value="1cr-5cr">₹1 Crore – ₹5 Crore</option>
                                <option value="5cr-25cr">₹5 Crore – ₹25 Crore</option>
                                <option value="above-25cr">Above ₹25 Crore</option>
                            </select>
                        </div>
                        <div className="credit-app__field">
                            <label htmlFor="creditRequired">Credit Limit Required</label>
                            <select id="creditRequired" name="creditRequired" value={form.creditRequired} onChange={handleChange}>
                                <option value="">Select range</option>
                                <option value="upto-50k">Up to ₹50,000</option>
                                <option value="50k-2l">₹50,000 – ₹2,00,000</option>
                                <option value="2l-5l">₹2,00,000 – ₹5,00,000</option>
                                <option value="above-5l">Above ₹5,00,000</option>
                            </select>
                        </div>
                        <div className="credit-app__field credit-app__field--full">
                            <label htmlFor="additionalNotes">Additional Notes (Optional)</label>
                            <textarea
                                id="additionalNotes" name="additionalNotes" rows={3}
                                placeholder="Any additional information about your procurement needs..."
                                value={form.additionalNotes} onChange={handleChange}
                            />
                        </div>
                    </div>

                    <button type="submit" className="credit-app__submit">
                        Submit Application
                    </button>
                </form>

                {/* Support Section */}
                <div className="credit-app__support">
                    <h3>Facing issues applying for credit?</h3>
                    <p>Get dedicated support from our credit team:</p>
                    <div className="credit-app__support-links">
                        <a href="tel:+919876543210">
                            <Phone size={18} /> +91 98765 43210
                        </a>
                        <a href="mailto:credit@primeserve.in">
                            <Mail size={18} /> credit@primeserve.in
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
