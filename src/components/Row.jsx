import { useState, useEffect, useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import MovieCard from './MovieCard';

export default function Row({ title, fetchFn, onMovieClick }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const rowRef = useRef(null);

    useEffect(() => {
        fetchFn()
            .then(setMovies)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [fetchFn]);

    const scroll = (direction) => {
        const container = rowRef.current;
        if (!container) return;
        const amount = container.clientWidth * 0.75;
        container.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
    };

    if (error) {
        return (
            <div className="px-8 md:px-12 py-4">
                <h2 className="text-white font-bold text-xl mb-2">{title}</h2>
                <p className="text-red-400 text-sm">Failed to load: {error}</p>
            </div>
        );
    }

    return (
        <section className="px-4 md:px-8 py-6 group/row relative">
            {/* Section title */}
            <h2 className="text-white font-bold text-lg md:text-xl mb-3 px-2 flex items-center gap-2">
                <span className="w-1 h-5 bg-gradient-to-b from-red-500 to-red-700 rounded-full inline-block" />
                {title}
            </h2>

            {/* Scroll area */}
            <div className="relative">
                {/* Left arrow */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-black/90 text-white p-2 rounded-r-md opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
                    aria-label="Scroll left"
                >
                    <FaChevronLeft size={16} />
                </button>

                {/* Movies list */}
                <div
                    ref={rowRef}
                    className="flex gap-3 overflow-x-auto hide-scrollbar pb-2"
                >
                    {loading
                        ? Array.from({ length: 8 }).map((_, i) => (
                            <div
                                key={i}
                                className="shimmer flex-shrink-0 w-36 md:w-44 aspect-[2/3] rounded-md"
                            />
                        ))
                        : movies.map((movie) => (
                            <MovieCard
                                key={movie.id}
                                movie={movie}
                                onClick={onMovieClick}
                            />
                        ))}
                </div>

                {/* Right arrow */}
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-black/90 text-white p-2 rounded-l-md opacity-0 group-hover/row:opacity-100 transition-opacity duration-300"
                    aria-label="Scroll right"
                >
                    <FaChevronRight size={16} />
                </button>
            </div>
        </section>
    );
}
