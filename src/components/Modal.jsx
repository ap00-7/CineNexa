import { useEffect } from 'react';
import { FaTimes, FaStar, FaCalendarAlt, FaThumbsUp } from 'react-icons/fa';
import { IMAGE_BASE_URL, POSTER_BASE_URL } from '../services/tmdb';

export default function Modal({ movie, onClose }) {
    /* Close on Escape key */
    useEffect(() => {
        const handleKey = (e) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    /* Prevent body scroll */
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = ''; };
    }, []);

    if (!movie) return null;

    const backdropUrl = movie.backdrop_path
        ? `${IMAGE_BASE_URL}${movie.backdrop_path}`
        : null;

    const posterUrl = movie.poster_path
        ? `${POSTER_BASE_URL}${movie.poster_path}`
        : null;

    return (
        <div
            className="modal-overlay fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)' }}
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div
                className="modal-content relative bg-[#141420] rounded-xl overflow-hidden max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl"
                style={{ boxShadow: '0 0 60px rgba(229,9,32,0.15)' }}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black/90 text-white rounded-full p-2 transition-colors"
                    aria-label="Close modal"
                >
                    <FaTimes size={18} />
                </button>

                {/* Backdrop */}
                {backdropUrl ? (
                    <div className="relative w-full h-56 md:h-72 overflow-hidden flex-shrink-0">
                        <img
                            src={backdropUrl}
                            alt={movie.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#141420] via-transparent to-transparent" />
                    </div>
                ) : (
                    <div className="w-full h-32 bg-gradient-to-br from-red-900/40 to-[#0a0a0f] flex-shrink-0" />
                )}

                {/* Content */}
                <div className="flex gap-5 px-6 pb-6 pt-3 overflow-y-auto hide-scrollbar">
                    {/* Poster */}
                    {posterUrl && (
                        <img
                            src={posterUrl}
                            alt={movie.title}
                            className="hidden md:block flex-shrink-0 w-28 h-auto rounded-lg -mt-14 relative z-10 shadow-xl ring-2 ring-red-700/40 object-cover"
                        />
                    )}

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                        <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight mb-2">
                            {movie.title || movie.name}
                        </h2>

                        {/* Meta row */}
                        <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                            <span className="rating-badge flex items-center gap-1">
                                <FaStar size={11} /> {movie.vote_average?.toFixed(1)}
                            </span>
                            {movie.release_date && (
                                <span className="flex items-center gap-1 text-gray-400">
                                    <FaCalendarAlt size={12} />
                                    {movie.release_date}
                                </span>
                            )}
                            {movie.vote_count > 0 && (
                                <span className="flex items-center gap-1 text-gray-400">
                                    <FaThumbsUp size={12} />
                                    {movie.vote_count?.toLocaleString()}
                                </span>
                            )}
                            {movie.adult === false && (
                                <span className="border border-gray-500 text-gray-400 text-xs px-2 py-0.5 rounded">
                                    PG-13
                                </span>
                            )}
                        </div>

                        {/* Overview */}
                        <p className="text-gray-300 text-sm leading-relaxed">
                            {movie.overview || 'No overview available.'}
                        </p>

                        {/* Bottom info */}
                        {movie.original_language && (
                            <p className="mt-4 text-xs text-gray-500 uppercase tracking-wider">
                                Language: <span className="text-gray-400">{movie.original_language.toUpperCase()}</span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
