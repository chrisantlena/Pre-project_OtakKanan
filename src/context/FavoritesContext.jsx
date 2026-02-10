import { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => useContext(FavoritesContext);

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        const storedFavorites = localStorage.getItem('booktrack_favorites');
        return storedFavorites ? JSON.parse(storedFavorites) : [];
    });

    useEffect(() => {
        localStorage.setItem('booktrack_favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (book) => {
        setFavorites((prev) => {
            if (prev.some(fav => fav.id === book.id)) return prev;
            return [...prev, book];
        });
    };

    const removeFromFavorites = (bookId) => {
        setFavorites((prev) => prev.filter(book => book.id !== bookId));
    };

    const isFavorite = (bookId) => {
        return favorites.some(book => book.id === bookId);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};
