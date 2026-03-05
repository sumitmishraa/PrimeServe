import { type ReactNode } from 'react';
import './Container.css';

type ContainerMaxWidth = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

interface ContainerProps {
    children: ReactNode;
    maxWidth?: ContainerMaxWidth;
    className?: string;
    as?: 'div' | 'section' | 'main' | 'article';
}

export function Container({
    children,
    maxWidth = '2xl',
    className = '',
    as: Tag = 'div',
}: ContainerProps) {
    const classes = ['container', `container--${maxWidth}`, className]
        .filter(Boolean)
        .join(' ');

    return <Tag className={classes}>{children}</Tag>;
}
