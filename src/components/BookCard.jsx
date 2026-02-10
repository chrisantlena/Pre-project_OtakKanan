import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

const BookCard = ({ book }) => {
    const [darkMode, setDarkMode] = useState(false);
    const { isFavorite, addToFavorites, removeFromFavorites } = useFavorites();
    const favorite = isFavorite(book.id);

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

    const handleFavoriteClick = (e) => {
        e.preventDefault(); // Prevent navigating to detail if clicking the heart
        if (favorite) {
            removeFromFavorites(book.id);
        } else {
            addToFavorites(book);
        }
    };

    return (
        <Link to={`/book/${book.id}`} state={{ first_publish_year: book.first_publish_year }} className="block group">
            <div className={`rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col ${darkMode ? 'bg-beige-200' : 'bg-brown-800'
                }`}>
                <div className="relative aspect-3/3 overflow-hidden">
                    <img
                        src={book.cover}
                        alt={book.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        loading="lazy"
                    />
                    <button
                        onClick={handleFavoriteClick}
                        className={`absolute top-2 right-2 p-2 rounded-full shadow-md z-10 transition-colors ${favorite
                            ? 'bg-red-500 text-white'
                            : darkMode
                                ? 'bg-black/50 text-gray-300 hover:text-red-500'
                                : 'bg-white/80 text-gray-600 hover:text-red-500'
                            }`}
                    >
                        <Heart className={`h-5 w-5 ${favorite ? 'fill-current' : ''}`} />
                    </button>
                </div>

                <div className="p-4 flex-1 flex flex-col">
                    <h3 className={`text-lg font-bold line-clamp-1 mb-1 ${darkMode ? 'text-brown-800' : 'text-white'
                        }`}>{book.title}</h3>
                    <p className={`text-sm line-clamp-1 mb-2 ${darkMode ? 'text-brown-600' : 'text-beige-200'
                        }`}>by {book.author}</p>
                    <div className="mt-auto">
                        <span className={`text-xs px-2 py-1 rounded ${darkMode
                            ? 'bg-brown-700 text-white'
                            : 'bg-gray-500/50 text-white'
                            }`}>
                            {book.first_publish_year || 'N/A'}
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;
