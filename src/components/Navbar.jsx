import { useState, useEffect, useRef } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { searchMovies } from '../services/tmdb';

export default function Navbar({ onSearchResults, onClearSearch }) {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    /* Handle scroll to apply solid bg */
    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    /* Focus input when search opens */
    useEffect(() => {
        if (searchOpen && inputRef.current) inputRef.current.focus();
    }, [searchOpen]);

    /* Search with debounce */
    useEffect(() => {
        if (!query.trim()) {
            onClearSearch?.();
            return;
        }
        const t = setTimeout(async () => {
            try {
                const results = await searchMovies(query.trim());
                onSearchResults?.(results, query.trim());
            } catch (err) {
                console.error('Search error:', err);
            }
        }, 400);
        return () => clearTimeout(t);
    }, [query]);

    const handleCloseSearch = () => {
        setSearchOpen(false);
        setQuery('');
        onClearSearch?.();
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-500 ${scrolled
                    ? 'bg-[#0a0a0f]/95 shadow-2xl backdrop-blur-md'
                    : 'bg-gradient-to-b from-black/80 to-transparent'
                }`}
        >
            {/* Logo */}
            <div className="flex items-center gap-8">
                <span className="cine-logo text-2xl md:text-3xl select-none tracking-wider">
                    CINENEXA
                </span>
                <div className="hidden md:flex items-center gap-5 text-sm text-gray-300">
                    {['Home', 'TV Shows', 'Movies', 'New & Popular', 'My List'].map((link) => (
                        <button
                            key={link}
                            className="hover:text-white transition-colors duration-200 cursor-pointer"
                        >
                            {link}
                        </button>
                    ))}
                </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="flex items-center gap-2">
                    {searchOpen ? (
                        <div className="flex items-center gap-2">
                            <input
                                ref={inputRef}
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Titles, people, genres…"
                                className="search-input w-44 md:w-64"
                            />
                            <button
                                onClick={handleCloseSearch}
                                className="text-gray-400 hover:text-white transition-colors p-1"
                            >
                                <FiX size={18} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setSearchOpen(true)}
                            className="text-gray-300 hover:text-white transition-colors p-1"
                            aria-label="Open search"
                        >
                            <FiSearch size={20} />
                        </button>
                    )}
                </div>

                {/* Avatar */}
                <div className="w-8 h-8 rounded-sm bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center cursor-pointer select-none text-sm font-bold">
                    CN
                </div>
            </div>
        </nav>
    );
}
