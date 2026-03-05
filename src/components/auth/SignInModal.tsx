import { useState } from 'react';
import { Eye, EyeOff, CheckCircle } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Tabs } from '../ui/Tabs';
import './SignInModal.css';

interface SignInModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function SignInModal({ isOpen, onClose }: SignInModalProps) {
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSuccess = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            onClose();
        }, 2000);
    };

    const tabs = [
        {
            label: 'Sign In',
            content: <SignInForm onSuccess={handleSuccess} />,
        },
        {
            label: 'Register',
            content: <RegisterForm onSuccess={handleSuccess} />,
        },
    ];

    return (
        <Modal isOpen={isOpen} onClose={onClose} size="sm">
            {showSuccess ? (
                <div className="auth-success">
                    <div className="auth-success__icon">
                        <CheckCircle size={32} />
                    </div>
                    <h3>Welcome!</h3>
                    <p>You have been signed in successfully.</p>
                </div>
            ) : (
                <>
                    <div className="auth-modal__intro">
                        <h3>Welcome to PrimeServe</h3>
                        <p>Sign in to access bulk pricing, credit terms, and more.</p>
                    </div>
                    <Tabs tabs={tabs} defaultTab={0} />
                </>
            )}
        </Modal>
    );
}

/* ── Sign In Form ────────────────────────────────────────── */

function SignInForm({ onSuccess }: { onSuccess: () => void }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);

    const validate = () => {
        const errs: Record<string, string> = {};
        if (!email) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email';
        if (!password) errs.password = 'Password is required';
        else if (password.length < 6) errs.password = 'At least 6 characters';
        return errs;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            onSuccess();
        }, 1000);
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-form__group">
                <label className="auth-form__label" htmlFor="signin-email">Email Address</label>
                <input
                    id="signin-email"
                    type="email"
                    className={`auth-form__input${errors.email ? ' auth-form__input--error' : ''}`}
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                />
                {errors.email && <span className="auth-form__error">{errors.email}</span>}
            </div>

            <div className="auth-form__group">
                <label className="auth-form__label" htmlFor="signin-password">Password</label>
                <div className="auth-form__password-wrapper">
                    <input
                        id="signin-password"
                        type={showPassword ? 'text' : 'password'}
                        className={`auth-form__input${errors.password ? ' auth-form__input--error' : ''}`}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                    />
                    <button
                        type="button"
                        className="auth-form__password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
                {errors.password && <span className="auth-form__error">{errors.password}</span>}
            </div>

            <button type="submit" className="auth-form__submit" disabled={isLoading}>
                {isLoading ? 'Signing in…' : 'Sign In'}
            </button>
        </form>
    );
}

/* ── Register Form ───────────────────────────────────────── */

function RegisterForm({ onSuccess }: { onSuccess: () => void }) {
    const [form, setForm] = useState({
        name: '', company: '', email: '', phone: '', password: '', confirmPassword: '',
    });
    const [terms, setTerms] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [registered, setRegistered] = useState(false);

    const update = (field: string, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const validate = () => {
        const errs: Record<string, string> = {};
        if (!form.name) errs.name = 'Name is required';
        if (!form.email) errs.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
        if (!form.phone) errs.phone = 'Phone is required';
        if (!form.password) errs.password = 'Password is required';
        else if (form.password.length < 6) errs.password = 'At least 6 characters';
        if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
        if (!terms) errs.terms = 'You must accept the terms';
        return errs;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length > 0) return;

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setRegistered(true);
            setTimeout(() => onSuccess(), 1500);
        }, 1000);
    };

    if (registered) {
        return (
            <div className="auth-success">
                <div className="auth-success__icon">
                    <CheckCircle size={32} />
                </div>
                <h3>Account Created!</h3>
                <p>Please sign in with your new credentials.</p>
            </div>
        );
    }

    return (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-form__row">
                <div className="auth-form__group">
                    <label className="auth-form__label" htmlFor="reg-name">Full Name *</label>
                    <input id="reg-name" type="text" className={`auth-form__input${errors.name ? ' auth-form__input--error' : ''}`}
                        placeholder="John Doe" value={form.name} onChange={(e) => update('name', e.target.value)} />
                    {errors.name && <span className="auth-form__error">{errors.name}</span>}
                </div>
                <div className="auth-form__group">
                    <label className="auth-form__label" htmlFor="reg-company">Company</label>
                    <input id="reg-company" type="text" className="auth-form__input"
                        placeholder="Acme Corp" value={form.company} onChange={(e) => update('company', e.target.value)} />
                </div>
            </div>

            <div className="auth-form__row">
                <div className="auth-form__group">
                    <label className="auth-form__label" htmlFor="reg-email">Email *</label>
                    <input id="reg-email" type="email" className={`auth-form__input${errors.email ? ' auth-form__input--error' : ''}`}
                        placeholder="you@company.com" value={form.email} onChange={(e) => update('email', e.target.value)} />
                    {errors.email && <span className="auth-form__error">{errors.email}</span>}
                </div>
                <div className="auth-form__group">
                    <label className="auth-form__label" htmlFor="reg-phone">Phone *</label>
                    <input id="reg-phone" type="tel" className={`auth-form__input${errors.phone ? ' auth-form__input--error' : ''}`}
                        placeholder="+91 98765 43210" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                    {errors.phone && <span className="auth-form__error">{errors.phone}</span>}
                </div>
            </div>

            <div className="auth-form__group">
                <label className="auth-form__label" htmlFor="reg-password">Password *</label>
                <div className="auth-form__password-wrapper">
                    <input id="reg-password" type={showPassword ? 'text' : 'password'}
                        className={`auth-form__input${errors.password ? ' auth-form__input--error' : ''}`}
                        placeholder="At least 6 characters" value={form.password}
                        onChange={(e) => update('password', e.target.value)} />
                    <button type="button" className="auth-form__password-toggle"
                        onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide' : 'Show'}>
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
                {errors.password && <span className="auth-form__error">{errors.password}</span>}
            </div>

            <div className="auth-form__group">
                <label className="auth-form__label" htmlFor="reg-confirm">Confirm Password *</label>
                <input id="reg-confirm" type="password"
                    className={`auth-form__input${errors.confirmPassword ? ' auth-form__input--error' : ''}`}
                    placeholder="Re-enter password" value={form.confirmPassword}
                    onChange={(e) => update('confirmPassword', e.target.value)} />
                {errors.confirmPassword && <span className="auth-form__error">{errors.confirmPassword}</span>}
            </div>

            <div className="auth-form__terms">
                <input type="checkbox" id="reg-terms" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
                <label htmlFor="reg-terms">
                    I agree to the <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a>
                </label>
            </div>
            {errors.terms && <span className="auth-form__error" style={{ marginTop: '-8px' }}>{errors.terms}</span>}

            <button type="submit" className="auth-form__submit" disabled={isLoading}>
                {isLoading ? 'Creating Account…' : 'Create Account'}
            </button>
        </form>
    );
}
