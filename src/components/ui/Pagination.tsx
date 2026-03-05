import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Pagination.css';

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    showPrevNext?: boolean;
    maxVisible?: number;
}

export function Pagination({
    currentPage,
    totalPages,
    onPageChange,
    showPrevNext = true,
    maxVisible = 7,
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const getPageNumbers = () => {
        const pages: (number | string)[] = [];

        if (totalPages <= maxVisible) {
            // Show all pages if total is less than max visible
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            const leftEllipsis = currentPage > 3;
            const rightEllipsis = currentPage < totalPages - 2;

            if (leftEllipsis) {
                pages.push('...');
            }

            // Show pages around current page
            const start = Math.max(2, currentPage - 1);
            const end = Math.min(totalPages - 1, currentPage + 1);

            for (let i = start; i <= end; i++) {
                if (!pages.includes(i)) {
                    pages.push(i);
                }
            }

            if (rightEllipsis) {
                pages.push('...');
            }

            // Always show last page
            if (!pages.includes(totalPages)) {
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const handlePrevious = () => {
        if (currentPage > 1) {
            onPageChange(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            onPageChange(currentPage + 1);
        }
    };

    const pageNumbers = getPageNumbers();

    return (
        <nav className="pagination" role="navigation" aria-label="Pagination">
            <div className="pagination__inner">
                {/* Previous Button */}
                {showPrevNext && (
                    <button
                        type="button"
                        onClick={handlePrevious}
                        disabled={currentPage === 1}
                        className="pagination__button pagination__button--prev"
                        aria-label="Previous page"
                    >
                        <ChevronLeft size={18} />
                        <span className="pagination__button-text">Previous</span>
                    </button>
                )}

                {/* Page Numbers */}
                <div className="pagination__numbers">
                    {pageNumbers.map((page, index) => {
                        if (page === '...') {
                            return (
                                <span key={`ellipsis-${index}`} className="pagination__ellipsis">
                                    ...
                                </span>
                            );
                        }

                        const pageNumber = page as number;
                        const isActive = pageNumber === currentPage;

                        return (
                            <button
                                key={pageNumber}
                                type="button"
                                onClick={() => onPageChange(pageNumber)}
                                className={`pagination__number${isActive ? ' pagination__number--active' : ''}`}
                                aria-label={`Page ${pageNumber}`}
                                aria-current={isActive ? 'page' : undefined}
                            >
                                {pageNumber}
                            </button>
                        );
                    })}
                </div>

                {/* Next Button */}
                {showPrevNext && (
                    <button
                        type="button"
                        onClick={handleNext}
                        disabled={currentPage === totalPages}
                        className="pagination__button pagination__button--next"
                        aria-label="Next page"
                    >
                        <span className="pagination__button-text">Next</span>
                        <ChevronRight size={18} />
                    </button>
                )}
            </div>

            {/* Page Info */}
            <p className="pagination__info">
                Page {currentPage} of {totalPages}
            </p>
        </nav>
    );
}
