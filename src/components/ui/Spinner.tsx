import './Spinner.css';

type SpinnerSize = 'sm' | 'md' | 'lg';

interface SpinnerProps {
    size?: SpinnerSize;
    className?: string;
}

const sizeMap: Record<SpinnerSize, number> = {
    sm: 16,
    md: 24,
    lg: 40,
};

export function Spinner({ size = 'md', className = '' }: SpinnerProps) {
    const px = sizeMap[size];
    const classes = ['spinner', `spinner--${size}`, className]
        .filter(Boolean)
        .join(' ');

    return (
        <div
            className={classes}
            style={{ width: px, height: px }}
            role="status"
            aria-label="Loading"
        >
            <span className="sr-only">Loading...</span>
        </div>
    );
}
