import { useState, useEffect } from 'react';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import { getTrending } from '../services/tmdb';
import { IMAGE_BASE_URL } from '../services/tmdb';

export default function Banner({ onMovieClick }) {
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTrending()
            .then((movies) => {
                const pick = movies[Math.floor(Math.random() * 8)];
                setMovie(pick);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="relative w-full h-[85vh] shimmer flex items-end">
                <div className="gradient-bottom absolute inset-0" />
            </div>
        );
    }

    if (!movie) return null;

    const truncate = (str, n) =>
        str?.length > n ? str.substring(0, n) + '…' : str;

    return (
        <header
            className="relative w-full h-[85vh] md:h-[92vh] flex items-center bg-cover bg-top"
            style={{
                backgroundImage: `url(${IMAGE_BASE_URL}${movie.backdrop_path})`,
            }}
        >
            {/* Gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
            <div className="absolute inset-0 gradient-bottom" style={{ top: '40%' }} />

            {/* Content */}
            <div className="relative z-10 px-8 md:px-16 max-w-2xl">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 mb-4">
                    <span className="rating-badge">TRENDING</span>
                    <span className="text-gray-300 text-sm">
                        ⭐ {movie.vote_average?.toFixed(1)}
                    </span>
                </div>

                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight drop-shadow-2xl mb-4">
                    {movie.title || movie.name}
                </h1>

                <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-6 max-w-lg">
                    {truncate(movie.overview, 200)}
                </p>

                <div className="flex items-center gap-4 flex-wrap">
                    <button className="btn-play text-base">
                        <FaPlay size={14} />
                        Play
                    </button>
                    <button
                        className="btn-info text-base"
                        onClick={() => onMovieClick?.(movie)}
                    >
                        <FaInfoCircle size={16} />
                        More Info
                    </button>
                </div>

                {/* Year & genres row */}
                <div className="mt-5 flex items-center gap-3 text-sm text-gray-400">
                    <span>{movie.release_date?.split('-')[0]}</span>
                    <span>•</span>
                    <span>
                        {movie.vote_count?.toLocaleString()} ratings
                    </span>
                </div>
            </div>
        </header>
    );
}
