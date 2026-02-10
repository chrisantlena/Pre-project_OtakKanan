import { useState, useEffect } from 'react';
import { useFavorites } from '../context/FavoritesContext';
import BookCard from '../components/BookCard';
import Pagination from '../components/Pagination';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Favorites = () => {
    const [darkMode, setDarkMode] = useState(false);
    const { favorites } = useFavorites();
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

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

    // Calculate pagination
    const totalPages = Math.ceil(favorites.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentFavorites = favorites.slice(startIndex, endIndex);

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-brown-950' : 'bg-beige-50'
            }`}>
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <Heart className="h-8 w-8 text-red-500 fill-current" />
                    <h1 className={`text-3xl font-bold ${darkMode ? 'text-beige-200' : 'text-brown-800'
                        }`}>My Favorites</h1>
                </div>

                {favorites.length === 0 ? (
                    <div className={`text-center py-16 rounded-lg shadow-sm ${darkMode ? 'bg-beige-200' : 'bg-white'
                        }`}>
                        <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h2 className={`text-xl font-semibold mb-2 ${darkMode ? 'text-brown-800' : 'text-gray-900'
                            }`}>No favorites yet</h2>
                        <p className={`mb-6 ${darkMode ? 'text-white' : 'text-gray-600'
                            }`}>
                            Start adding books to your favorites list by clicking the heart icon on any book.
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brown-800 hover:bg-brown-900 transition-colors"
                        >
                            Browse Books
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {currentFavorites.map((book) => (
                                <BookCard key={book.id} book={book} />
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="mt-12">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Favorites;
