import { useState, useCallback } from 'react';
import Banner from '../components/Banner';
import Row from '../components/Row';
import Modal from '../components/Modal';
import MovieCard from '../components/MovieCard';
import {
    getTrending,
    getTopRated,
    getPopular,
    getUpcoming,
    getActionMovies,
} from '../services/tmdb';

const ROWS = [
    { title: '🔥 Trending Now', fetchFn: getTrending },
    { title: '⭐ Top Rated', fetchFn: getTopRated },
    { title: '🎬 Popular', fetchFn: getPopular },
    { title: '🗓️ Upcoming', fetchFn: getUpcoming },
    { title: '💥 Action Movies', fetchFn: getActionMovies },
];

export default function Home({ searchResults, searchQuery }) {
    const [selectedMovie, setSelectedMovie] = useState(null);

    const handleMovieClick = useCallback((movie) => setSelectedMovie(movie), []);
    const handleCloseModal = useCallback(() => setSelectedMovie(null), []);

    return (
        <div className="min-h-screen bg-[#0a0a0f] pb-20">
            {/* Hero Banner — hide when searching */}
            {!searchResults && (
                <Banner onMovieClick={handleMovieClick} />
            )}

            {/* Search Results */}
            {searchResults && (
                <div className="pt-28 px-4 md:px-8">
                    <h2 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                        <span className="w-1 h-5 bg-gradient-to-b from-red-500 to-red-700 rounded-full inline-block" />
                        Search results for &ldquo;{searchQuery}&rdquo; —{' '}
                        <span className="text-gray-400 font-normal text-base">
                            {searchResults.length} found
                        </span>
                    </h2>

                    {searchResults.length === 0 ? (
                        <div className="flex flex-col items-center py-24 text-gray-500">
                            <span className="text-6xl mb-4">🎭</span>
                            <p className="text-lg">No results found. Try a different title.</p>
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-4">
                            {searchResults.map((movie) => (
                                <MovieCard
                                    key={movie.id}
                                    movie={movie}
                                    onClick={handleMovieClick}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Category Rows */}
            {!searchResults && (
                <div className="-mt-20 relative z-10">
                    {ROWS.map((row) => (
                        <Row
                            key={row.title}
                            title={row.title}
                            fetchFn={row.fetchFn}
                            onMovieClick={handleMovieClick}
                        />
                    ))}
                </div>
            )}

            {/* Movie Detail Modal */}
            {selectedMovie && (
                <Modal movie={selectedMovie} onClose={handleCloseModal} />
            )}
        </div>
    );
}
