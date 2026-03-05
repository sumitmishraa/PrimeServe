import { type ReactNode } from 'react';
import './Card.css';

interface CardProps {
    children: ReactNode;
    className?: string;
    hoverable?: boolean;
    noPadding?: boolean;
    onClick?: () => void;
}

export function Card({
    children,
    className = '',
    hoverable = true,
    noPadding = false,
    onClick,
}: CardProps) {
    const classes = [
        'card',
        hoverable ? 'card--hoverable' : '',
        noPadding ? 'card--no-padding' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <div className={classes} onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}>
            {children}
        </div>
    );
}
