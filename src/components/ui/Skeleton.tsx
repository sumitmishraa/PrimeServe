import './Skeleton.css';

type SkeletonVariant = 'text' | 'text-sm' | 'text-lg' | 'image' | 'button' | 'avatar' | 'card';

interface SkeletonProps {
    variant?: SkeletonVariant;
    width?: string | number;
    height?: string | number;
    className?: string;
}

export function Skeleton({
    variant = 'text',
    width,
    height,
    className = '',
}: SkeletonProps) {
    const classes = ['skeleton', `skeleton--${variant}`, className]
        .filter(Boolean)
        .join(' ');

    const style: React.CSSProperties = {};
    if (width) style.width = typeof width === 'number' ? `${width}px` : width;
    if (height) style.height = typeof height === 'number' ? `${height}px` : height;

    return (
        <div
            className={classes}
            style={style}
            role="status"
            aria-label="Loading..."
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}
