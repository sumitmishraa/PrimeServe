import { type InputHTMLAttributes, type TextareaHTMLAttributes, forwardRef } from 'react';
import './Input.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    helperText?: string;
    error?: string;
    required?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, helperText, error, required, className = '', id, ...props }, ref) => {
        const inputId = id || `input-${label?.toLowerCase().replace(/\s+/g, '-') || 'field'}`;
        const fieldClasses = [
            'input-group__field',
            error ? 'input-group__field--error' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className="input-group">
                {label && (
                    <label
                        htmlFor={inputId}
                        className={`input-group__label${required ? ' input-group__label--required' : ''}`}
                    >
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    id={inputId}
                    className={fieldClasses}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
                    {...props}
                />
                {error && (
                    <span id={`${inputId}-error`} className="input-group__error" role="alert">
                        {error}
                    </span>
                )}
                {!error && helperText && (
                    <span id={`${inputId}-helper`} className="input-group__helper">
                        {helperText}
                    </span>
                )}
            </div>
        );
    }
);

Input.displayName = 'Input';

/* ── Textarea ───────────────────────────────────── */
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    helperText?: string;
    error?: string;
    required?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, helperText, error, required, className = '', id, ...props }, ref) => {
        const textareaId = id || `textarea-${label?.toLowerCase().replace(/\s+/g, '-') || 'field'}`;
        const fieldClasses = [
            'input-group__field',
            'input-group__textarea',
            error ? 'input-group__field--error' : '',
            className,
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <div className="input-group">
                {label && (
                    <label
                        htmlFor={textareaId}
                        className={`input-group__label${required ? ' input-group__label--required' : ''}`}
                    >
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    id={textareaId}
                    className={fieldClasses}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
                    {...props}
                />
                {error && (
                    <span id={`${textareaId}-error`} className="input-group__error" role="alert">
                        {error}
                    </span>
                )}
                {!error && helperText && (
                    <span id={`${textareaId}-helper`} className="input-group__helper">
                        {helperText}
                    </span>
                )}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
