import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const [darkMode, setDarkMode] = useState(false);

    // Sync darkMode state with localStorage
    useEffect(() => {
        const checkDarkMode = () => {
            const isDark = localStorage.theme === 'dark';
            setDarkMode(isDark);
        };

        checkDarkMode();
        const interval = setInterval(checkDarkMode, 100);
        return () => clearInterval(interval);
    }, []);

    // Generate page numbers to display
    // Always show first, last, current, and neighbors
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5; // e.g., 1 ... 4 5 6 ... 10

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Complex logic for ellipsis
            if (currentPage <= 3) {
                pages.push(1, 2, 3, 4, '...', totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
            }
        }
        return pages;
    };

    return (
        <div className="flex justify-center items-center space-x-2 mt-8">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`w-[28px] h-[49px] flex items-center justify-center font-kreon text-[23px] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 rounded-lg transition-colors ${darkMode ? 'text-white' : 'text-black'
                    }`}
                aria-label="Previous Page"
            >
                &lt;
            </button>

            {getPageNumbers().map((page, index) => (
                <button
                    key={index}
                    onClick={() => typeof page === 'number' ? onPageChange(page) : null}
                    disabled={page === '...'}
                    className={`min-w-[40px] h-[49px] px-2 flex items-center justify-center font-kreon text-[23px] transition-all ${page === currentPage
                        ? darkMode
                            ? 'text-brown-800 border border-beige-200 rounded-[100px] bg-beige-200'
                            : 'text-black border border-black rounded-[100px]'
                        : darkMode
                            ? 'text-beige-200 hover:text-white'
                            : 'text-[#A0A0A0] hover:text-black'
                        } ${page === '...' ? 'cursor-default' : ''}`}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`w-[28px] h-[49px] flex items-center justify-center font-kreon text-[23px] disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 rounded-lg transition-colors ${darkMode ? 'text-white' : 'text-black'
                    }`}
                aria-label="Next Page"
            >
                &gt;
            </button>
        </div>
    );
};

export default Pagination;
