import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchBooks, getPopularBooks } from '../services/api';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';

const Home = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [searchParams, setSearchParams] = useSearchParams();
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalPages, setTotalPages] = useState(0);

    const query = searchParams.get('q') || '';
    const page = parseInt(searchParams.get('page') || '1');

    // Sync darkMode state with localStorage and DOM
    useEffect(() => {
        const checkDarkMode = () => {
            const isDark = localStorage.theme === 'dark';
            setDarkMode(isDark);
        };

        // Initial check
        checkDarkMode();

        // Listen for storage changes (from Navbar toggle)
        const interval = setInterval(checkDarkMode, 100);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        loadBooks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [page, query]);

    const loadBooks = async () => {
        setLoading(true);
        setError(null);
        try {
            let result;
            if (query) {
                result = await searchBooks(query, page);
            } else {
                result = await getPopularBooks(page);
            }

            setBooks(result.data);

            // Calculate total pages (assuming 20 items per page)
            // Capping at 100 pages to avoid UI issues with APIs returning millions of results
            const total = result.total || 0;
            const calculatedPages = Math.ceil(total / 20);
            setTotalPages(Math.min(calculatedPages, 100));

        } catch (err) {
            setError('Failed to load books. Please try again.');
            setBooks([]);
        } finally {
            setLoading(false);
        }
    };

    const handlePageChange = (newPage) => {
        // Update URL params
        const newParams = new URLSearchParams(searchParams);
        newParams.set('page', newPage);
        setSearchParams(newParams);
    };

    return (
        <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-brown-950' : 'bg-beige-50'
            }`}>


            {/* Hero Section - Only show when not searching */}
            {!query && (
                <div className={`transition-colors duration-200 min-h-[400px] md:h-[488px] flex items-center relative overflow-hidden py-8 md:py-0 ${darkMode ? 'bg-brown-800' : 'bg-beige-200'
                    }`}>
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[100px] items-center">
                            {/* Text Content */}
                            <div className="space-y-4 md:space-y-6 order-2 md:order-1">
                                <h1 className={`text-3xl sm:text-4xl md:text-[50px] md:leading-[63px] font-kreon font-normal ${darkMode ? 'text-beige-100' : 'text-black'
                                    }`}>
                                    Change the way you read your books
                                </h1>
                                <p className={`text-base sm:text-lg font-medium max-w-lg font-kreon ${darkMode ? 'text-white' : 'text-black'
                                    }`}>
                                    From discovering new authors to building your personal library, BookTrack helps you organize your reading journey.
                                </p>
                                <div className="pt-2 md:pt-4 flex justify-start w-full max-w-lg">
                                    <button
                                        onClick={() => document.getElementById('browse-books').scrollIntoView({ behavior: 'smooth' })}
                                        className={`px-6 sm:px-10 py-3 sm:py-4 text-lg sm:text-xl font-kreon font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${darkMode
                                            ? 'bg-beige-500 text-beige-200 hover:bg-beige-400'
                                            : 'bg-brown-800 text-white hover:bg-brown-900'
                                            }`}
                                    >
                                        See More
                                    </button>
                                </div>
                            </div>

                            {/* Hero Image */}
                            <div className="order-1 md:order-2 w-full md:w-[608px] h-[250px] sm:h-[350px] md:h-[428px] relative rounded-[10px] overflow-hidden shadow-xl transform transition-transform hover:scale-[1.02] duration-500 mx-auto md:mx-0">
                                {/* Placeholder for 'image.png' from Figma */}
                                <img
                                    src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=1000"
                                    alt="Magical Library"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Content Section */}
            <div id="browse-books" className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${query ? 'py-8' : 'py-[50px]'}`}>
                <div className={`flex ${query ? 'justify-start' : 'justify-center'} mb-[20px]`}>
                    <h2 className={`font-kreon ${query ? 'text-2xl font-semibold' : 'text-[50px] leading-[63px] font-normal'} ${darkMode ? 'text-beige-200' : 'text-black'
                        }`}>
                        {query ? `Search Result '${query}'` : 'Popular Books'}
                    </h2>
                </div>

                {error && <div className="text-center text-red-500 py-8">{error}</div>}

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <>
                        {books.length > 0 ? (
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                                {books.map((book, index) => (
                                    <BookCard key={`${book.id}-${index}`} book={book} />
                                ))}
                            </div>
                        ) : (
                            !error && (
                                <div className="text-center text-gray-500 dark:text-gray-400 py-20 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                                    <p className="text-xl">
                                        {query ? 'No books found matching your criteria.' : 'No books available.'}
                                    </p>
                                </div>
                            )
                        )}

                        {/* Pagination */}
                        {books.length > 0 && (
                            <div className="mt-12">
                                <Pagination
                                    currentPage={page}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Home;
