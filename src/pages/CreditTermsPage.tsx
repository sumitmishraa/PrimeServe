import {
    CreditCard, Clock, FileText, ShieldCheck,
    AlertCircle, ArrowRight,
} from 'lucide-react';
import './CreditTermsPage.css';


const PAYMENT_METHODS = [
    'Credit/Debit Cards (Visa, MasterCard, RuPay)',
    'UPI (Google Pay, PhonePe, Paytm)',
    'Net Banking (All major banks)',
    'NEFT / RTGS Bank Transfer',
    'Check Payments',
];

export function CreditTermsPage() {
    return (
        <div>
            {/* Hero */}
            <section className="credit-hero">
                <CreditCard size={32} className="credit-hero__icon" />
                <h1>Credit Terms & Payment Options</h1>
                <p>
                    Flexible credit lines and multiple payment options designed to
                    support your business procurement needs.
                </p>
            </section>

            {/* How It Works */}
            <section className="credit-section">
                <div className="credit-section__header">
                    <h2>How Credit Terms Work</h2>
                    <p>Simple, transparent credit for your business purchases.</p>
                </div>
                <div className="credit-steps">
                    <div className="credit-step">
                        <div className="credit-step__num">1</div>
                        <h3>Apply for Credit</h3>
                        <p>Submit your business details and GST information through your account dashboard.</p>
                    </div>
                    <div className="credit-step__arrow"><ArrowRight size={20} /></div>
                    <div className="credit-step">
                        <div className="credit-step__num">2</div>
                        <h3>Get Approved</h3>
                        <p>Our team reviews your application within 24–48 hours and assigns a credit limit.</p>
                    </div>
                    <div className="credit-step__arrow"><ArrowRight size={20} /></div>
                    <div className="credit-step">
                        <div className="credit-step__num">3</div>
                        <h3>Order on Credit</h3>
                        <p>Place orders using your credit line and pay within the agreed credit period.</p>
                    </div>
                </div>
            </section>


            {/* Payment Methods */}
            <section className="credit-section credit-section--tinted">
                <div className="credit-section__header">
                    <h2>Accepted Payment Methods</h2>
                    <p>Multiple ways to settle your invoices conveniently.</p>
                </div>
                <div className="credit-payments">
                    {PAYMENT_METHODS.map((m) => (
                        <div key={m} className="credit-payment-item">
                            <ShieldCheck size={18} />
                            <span>{m}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Important Notes */}
            <section className="credit-section">
                <div className="credit-section__header">
                    <h2>Important Information</h2>
                </div>
                <div className="credit-notes">
                    <div className="credit-note">
                        <Clock size={20} />
                        <div>
                            <h4>Late Payment Policy</h4>
                            <p>A 1.5% monthly interest charge applies on overdue balances after the credit period ends.</p>
                        </div>
                    </div>
                    <div className="credit-note">
                        <AlertCircle size={20} />
                        <div>
                            <h4>Credit Limit Review</h4>
                            <p>Credit limits are reviewed quarterly based on your order volume and payment history.</p>
                        </div>
                    </div>
                    <div className="credit-note">
                        <FileText size={20} />
                        <div>
                            <h4>GST Invoicing</h4>
                            <p>All credit purchases include GST-compliant invoices for your tax records and input credit claims.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="credit-cta">
                <h2>Ready to Get Started?</h2>
                <p>Apply now and our team will set up your credit line within 24–48 business hours.</p>
                <div className="credit-cta__actions">
                    <a href="/apply-credit" className="credit-cta__btn credit-cta__btn--primary" target="_blank" rel="noopener noreferrer">
                        Apply for Credit
                    </a>
                </div>
                <div className="credit-cta__support">
                    <p>Facing issues in applying? Get dedicated support from our team:</p>
                    <div className="credit-cta__support-links">
                        <a href="tel:+919876543210">📞 +91 98765 43210</a>
                        <span className="credit-cta__divider">|</span>
                        <a href="mailto:credit@primeserve.in">✉️ credit@primeserve.in</a>
                    </div>
                </div>
            </section>
        </div>
    );
}
