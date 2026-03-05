import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import './Breadcrumb.css';

interface BreadcrumbItem {
    label: string;
    path?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
    showHome?: boolean;
}

export function Breadcrumb({ items, showHome = true }: BreadcrumbProps) {
    return (
        <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb__list">
                {/* Home Link */}
                {showHome && (
                    <li className="breadcrumb__item">
                        <Link to="/" className="breadcrumb__link" aria-label="Home">
                            <Home size={16} />
                            <span className="breadcrumb__label">Home</span>
                        </Link>
                        {items.length > 0 && (
                            <ChevronRight size={16} className="breadcrumb__separator" aria-hidden="true" />
                        )}
                    </li>
                )}

                {/* Breadcrumb Items */}
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <li key={index} className="breadcrumb__item">
                            {item.path && !isLast ? (
                                <Link to={item.path} className="breadcrumb__link">
                                    <span className="breadcrumb__label">{item.label}</span>
                                </Link>
                            ) : (
                                <span className="breadcrumb__current" aria-current="page">
                                    {item.label}
                                </span>
                            )}

                            {!isLast && (
                                <ChevronRight size={16} className="breadcrumb__separator" aria-hidden="true" />
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
