import { type ReactNode } from 'react';
import './Badge.css';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'pro';

interface BadgeProps {
    variant?: BadgeVariant;
    icon?: ReactNode;
    children: ReactNode;
    className?: string;
}

export function Badge({
    variant = 'default',
    icon,
    children,
    className = '',
}: BadgeProps) {
    const classes = ['badge', `badge--${variant}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <span className={classes}>
            {icon && <span className="badge__icon">{icon}</span>}
            {children}
        </span>
    );
}
