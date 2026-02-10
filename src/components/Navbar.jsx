import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Heart, Moon, Sun, Search, User, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false); // Simulated Auth State
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();


    useEffect(() => {
        // Check theme from localStorage only (no system preference)
        if (localStorage.theme === 'dark') {
            setDarkMode(true);
            document.documentElement.classList.add('dark');
        } else {
            // Default to light mode
            setDarkMode(false);
            document.documentElement.classList.remove('dark');
            if (!localStorage.theme) {
                localStorage.theme = 'light'; // Set default
            }
        }
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isProfileOpen && !event.target.closest('.profile-dropdown-container')) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isProfileOpen]);

    const toggleDarkMode = () => {
        if (darkMode) {
            document.documentElement.classList.remove('dark');
            localStorage.theme = 'light';
            setDarkMode(false);
        } else {
            document.documentElement.classList.add('dark');
            localStorage.theme = 'dark';
            setDarkMode(true);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/?q=${encodeURIComponent(searchQuery)}`);
            setSearchQuery(''); // Clear search bar after search
        } else {
            navigate('/');
        }
    };

    // Simulated Auth Toggle for Demo Purposes
    const toggleAuth = () => {
        setIsLoggedIn(!isLoggedIn);
        setIsProfileOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors ${darkMode ? 'bg-black border-brown-800' : 'bg-white border-beige-200'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center gap-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 shrink-0 group">
                        <BookOpen className="h-8 w-8 text-brown-800 transition-colors" strokeWidth={2.5} />
                        <span className="text-2xl font-bold font-kreon flex items-center">
                            <span className="text-brown-800">Book</span>
                            <span className="text-beige-500">Track</span>
                        </span>
                    </Link>

                    {/* Search Bar - Center */}
                    <div className="flex-1 max-w-2xl mx-8 hidden md:block">
                        <form onSubmit={handleSearch} className="relative w-full">
                            <input
                                type="text"
                                className={`w-full pl-10 pr-4 py-2.5 rounded-full border focus:ring-1 focus:ring-brown-500 outline-none transition-all font-kreon ${darkMode
                                    ? 'bg-beige-200 text-brown-800 border-beige-200 placeholder-brown-800/50'
                                    : 'bg-white text-brown-800 border-beige-500 placeholder-beige-500/50'
                                    }`}
                                placeholder="Search by author, title, or ISBN"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <Search className={`absolute left-3.5 top-1/2 transform -translate-y-1/2 h-5 w-5 ${darkMode ? 'text-brown-800' : 'text-beige-500'}`} />
                        </form>
                    </div>

                    {/* Actions - Right */}
                    <div className="flex items-center gap-4 shrink-0">
                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            {isLoggedIn ? (
                                <>
                                    <Link to="/favorites" className={`p-2 rounded-full transition-colors ml-1 ${darkMode
                                        ? 'text-white hover:bg-white hover:text-brown-800'
                                        : 'text-brown-800 hover:bg-beige-500 hover:text-beige-200'
                                        }`} title="Favorites">
                                        <Heart className="h-6 w-6" />
                                    </Link>

                                    <div className="relative profile-dropdown-container">
                                        <button
                                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                                            className={`p-2 rounded-full transition-colors ml-1 ${darkMode
                                                ? 'text-white hover:bg-white hover:text-brown-800'
                                                : 'text-brown-800 hover:bg-beige-500 hover:text-beige-200'
                                                }`}
                                            title="Profile"
                                        >
                                            <User className="h-6 w-6" />
                                        </button>

                                        {/* Dropdown Menu */}
                                        {isProfileOpen && (
                                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-beige-200 py-1 z-50 animate-in fade-in zoom-in-95 duration-200">
                                                <button
                                                    onClick={toggleAuth}
                                                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 font-kreon"
                                                >
                                                    <LogOut className="h-4 w-4" />
                                                    Log Out
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={toggleAuth}
                                        className={`px-6 py-2 border-2 font-kreon font-semibold rounded-full transition-all shadow-sm hover:shadow-md ${darkMode
                                            ? 'bg-black border-beige-200 text-beige-200 hover:bg-white hover:text-brown-800 hover:border-white'
                                            : 'bg-white border-brown-800 text-brown-800 hover:bg-beige-500 hover:text-beige-200 hover:border-beige-500'
                                            }`}
                                    >
                                        Login
                                    </button>
                                    <button
                                        onClick={toggleAuth}
                                        className={`px-6 py-2 border-2 font-kreon font-semibold rounded-full transition-all shadow-sm hover:shadow-md ${darkMode
                                            ? 'bg-beige-500 border-beige-500 text-beige-100 hover:bg-white hover:text-brown-800 hover:border-white'
                                            : 'bg-brown-800 border-brown-800 text-white hover:bg-beige-500 hover:text-beige-200 hover:border-beige-500'
                                            }`}
                                    >
                                        Sign Up
                                    </button>
                                </>
                            )}

                            {/* Dark Mode Toggle */}
                            <button
                                onClick={toggleDarkMode}
                                className={`p-2 rounded-full transition-colors ml-1 ${darkMode
                                    ? 'text-beige-200 hover:bg-white hover:text-brown-800'
                                    : 'text-brown-800 hover:bg-beige-500 hover:text-beige-200'
                                    }`}
                                aria-label="Toggle Dark Mode"
                            >
                                {darkMode ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
                            </button>
                        </div>

                        {/* Mobile Hamburger Menu */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`md:hidden p-2 rounded-full transition-colors ${darkMode
                                ? 'text-beige-200 hover:bg-white hover:text-brown-800'
                                : 'text-brown-800 hover:bg-beige-500 hover:text-beige-200'
                                }`}
                            aria-label="Toggle Menu"
                        >
                            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Sidebar */}
            {isMobileMenuOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/50 z-40 md:hidden"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    {/* Sidebar */}
                    <div className={`fixed top-0 right-0 h-full w-64 shadow-2xl z-50 md:hidden transform transition-transform duration-300 ease-in-out ${darkMode ? 'bg-black' : 'bg-white'
                        }`}>
                        <div className="p-6 space-y-4">
                            {/* Close button */}
                            <div className="flex justify-end mb-4">
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`p-2 rounded-full transition-colors ${darkMode
                                        ? 'hover:bg-beige-500 text-beige-200 hover:text-brown-800'
                                        : 'hover:bg-beige-100 text-brown-800'
                                        }`}
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>

                            {isLoggedIn ? (
                                <>
                                    <Link
                                        to="/favorites"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-kreon font-semibold transition-colors ${darkMode
                                            ? 'hover:bg-beige-500 text-beige-200 hover:text-brown-800'
                                            : 'hover:bg-beige-100 text-brown-800'
                                            }`}
                                    >
                                        <Heart className="h-5 w-5" />
                                        Favorites
                                    </Link>
                                    <button
                                        onClick={() => {
                                            toggleAuth();
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 text-red-600 font-kreon font-semibold transition-colors"
                                    >
                                        <LogOut className="h-5 w-5" />
                                        Log Out
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        onClick={() => {
                                            toggleAuth();
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`w-full px-6 py-3 border-2 font-kreon font-semibold rounded-full transition-all shadow-sm hover:shadow-md ${darkMode
                                            ? 'bg-black border-beige-200 text-beige-200 hover:bg-white hover:text-brown-800 hover:border-white'
                                            : 'bg-white border-brown-800 text-brown-800 hover:bg-beige-500 hover:text-beige-200 hover:border-beige-500'
                                            }`}
                                    >
                                        Login
                                    </button>
                                    <button
                                        onClick={() => {
                                            toggleAuth();
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className={`w-full px-6 py-3 border-2 font-kreon font-semibold rounded-full transition-all shadow-sm hover:shadow-md ${darkMode
                                            ? 'bg-beige-500 border-beige-500 text-beige-100 hover:bg-white hover:text-brown-800 hover:border-white'
                                            : 'bg-brown-800 border-brown-800 text-white hover:bg-beige-500 hover:text-beige-200 hover:border-beige-500'
                                            }`}
                                    >
                                        Sign Up
                                    </button>
                                </>
                            )}

                            {/* Dark Mode Toggle in Mobile Menu */}
                            <button
                                onClick={toggleDarkMode}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-kreon font-semibold transition-colors ${darkMode
                                    ? 'hover:bg-beige-500 text-beige-200 hover:text-brown-800'
                                    : 'hover:bg-beige-100 text-brown-800'
                                    }`}
                            >
                                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                                {darkMode ? 'Light Mode' : 'Dark Mode'}
                            </button>
                        </div>
                    </div>
                </>
            )}
        </nav>
    );
};

export default Navbar;
