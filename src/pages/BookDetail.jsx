import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, BookOpen, Calendar, MapPin, Tag, Heart } from 'lucide-react';
import { getBookDetails } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

const BookDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [darkMode, setDarkMode] = useState(false);

    const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();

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

    useEffect(() => {
        const loadBookDetails = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const data = await getBookDetails(id);
                if (data) {
                    setBook(data);
                } else {
                    setError('Book not found');
                }
            } catch (err) {
                setError('Failed to load book details');
            } finally {
                setLoading(false);
            }
        };
        loadBookDetails();
    }, [id]);

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
    );

    if (error || !book) return (
        <div className="text-center py-12">
            <p className="text-red-500 mb-4">{error || 'Book not found'}</p>
            <button onClick={() => navigate(-1)} className="text-blue-600 hover:underline">
                Go Back
            </button>
        </div>
    );

    const isFav = isFavorite(book.id);

    const handleFavoriteToggle = () => {
        // Need to reconstruct a minimal book object for the list view if strictly needed,
        // or we store the detailed one. For consistency with Search, we might want to ensure fields match.
        // The search result has: id, title, author, cover, first_publish_year.
        // The detail result has: id, title, description, covers, ...
        // We'll construct a compatible object for the favorites list.
        const bookForList = {
            id: book.id,
            title: book.title,
            // Detail API might not return author simply, so we use a placeholder if missing or check 'authors'
            // In api.js getBookDetails, we didn't fetch authors explicitly for detail view if not present in work data.
            // Let's assume for now we might miss author in favorites if added from detail page 
            // unless we improved getBookDetails or passed it via state.
            // For better UX, let's just use what we have.
            author: 'Unknown Author', // Limitation of current simple API call
            cover: book.covers && book.covers.length > 0
                ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-M.jpg`
                : 'https://via.placeholder.com/128x192?text=No+Cover',
            first_publish_year: 'N/A'
        };

        if (isFav) {
            removeFromFavorites(book.id);
        } else {
            addToFavorites(bookForList);
        }
    };

    const coverUrl = book.coverUrl
        ? book.coverUrl
        : (book.covers && book.covers.length > 0
            ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
            : 'https://via.placeholder.com/300x450?text=No+Cover');

    return (
        <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-brown-950' : 'bg-beige-50'
            }`}>
            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className={`flex items-center gap-2 mb-4 px-4 py-2 rounded-lg font-kreon font-semibold
                        transition-colors ${darkMode
                            ? 'text-beige-200 hover:bg-beige-200 hover:text-brown-800'
                            : 'text-brown-800 hover:bg-beige-100'
                        }`}
                >
                    <ArrowLeft className="h-5 w-5" />
                    Back
                </button>

                <div className="bg-white dark:bg-beige-200 rounded-3xl border-2 border-brown-800 shadow-xl overflow-hidden p-8">
                    <div className="md:flex gap-8">
                        {/* Left Section - Cover and Favorites Button */}
                        <div className="md:w-1/3 flex flex-col items-center">
                            <div className="relative shadow-xl rounded-lg overflow-hidden w-full max-w-[300px] bg-gray-200 dark:bg-gray-300">
                                <img
                                    src={coverUrl}
                                    alt={book.title}
                                    className="w-full h-auto object-cover"
                                />
                            </div>

                            {/* Add to Favorites Button */}
                            <button
                                onClick={handleFavoriteToggle}
                                className={`mt-6 w-full max-w-[300px] flex items-center justify-center gap-2 px-6 py-3 rounded-full font-kreon font-semibold transition-all ${isFav
                                    ? 'bg-red-200 text-red-600 hover:bg-red-300'
                                    : 'bg-pink-200 text-red-500 hover:bg-pink-300'
                                    }`}
                            >
                                <Heart className={`h-5 w-5 ${isFav ? 'fill-current' : ''}`} />
                                {isFav ? 'Remove from Favorites' : 'Add to Favorites'}
                            </button>
                        </div>

                        {/* Right Section - Book Information */}
                        <div className="md:w-2/3 mt-6 md:mt-0">
                            {/* Book Title */}
                            <h1 className="text-4xl font-kreon font-bold text-brown-800 dark:text-brown-800 mb-6">
                                {book.title}
                            </h1>

                            {/* Author */}
                            <div className="mb-6">
                                <p className="text-sm text-brown-700 dark:text-brown-700 font-kreon mb-1">Book's Author</p>
                                <p className="text-xl font-kreon font-semibold text-brown-800 dark:text-brown-800">
                                    {book.author || 'Unknown Author'}
                                </p>
                            </div>

                            {/* Metadata Grid */}
                            <div className="grid grid-cols-2 gap-6 mb-6">
                                {/* Release Year */}
                                <div>
                                    <p className="text-sm text-brown-700 dark:text-brown-700 font-kreon mb-1">Release Year</p>
                                    <p className="text-lg font-kreon text-brown-800 dark:text-brown-800">
                                        {book.first_publish_year || location.state?.first_publish_year || 'N/A'}
                                    </p>
                                </div>

                                {/* Genre */}
                                <div>
                                    <p className="text-sm text-brown-700 dark:text-brown-700 font-kreon mb-1">Genre</p>
                                    <p className="text-lg font-kreon text-brown-800 dark:text-brown-800">
                                        {book.subjects ? book.subjects.split(',')[0].trim() : 'N/A'}
                                    </p>
                                </div>

                                {/* ISBN */}
                                <div>
                                    <p className="text-sm text-brown-700 dark:text-brown-700 font-kreon mb-1">ISBN</p>
                                    <p className="text-lg font-kreon text-brown-800 dark:text-brown-800">
                                        {book.isbn || 'N/A'}
                                    </p>
                                </div>

                                {/* Language */}
                                <div>
                                    <p className="text-sm text-brown-700 dark:text-brown-700 font-kreon mb-1">Language</p>
                                    <p className="text-lg font-kreon text-brown-800 dark:text-brown-800">
                                        {book.language || 'N/A'}
                                    </p>
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <p className="text-sm text-brown-700 dark:text-brown-700 font-kreon mb-2">Description</p>
                                <div className="border border-brown-300 dark:border-brown-400 rounded-xl p-4 bg-white dark:bg-beige-100 min-h-[120px]">
                                    <p className="text-brown-800 dark:text-brown-800 leading-relaxed font-kreon wrap-break-word">
                                        {book.description || "No description available."}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetail;
