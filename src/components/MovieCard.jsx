import { POSTER_BASE_URL } from '../services/tmdb';

export default function MovieCard({ movie, onClick }) {
    const posterUrl = movie.poster_path
        ? `${POSTER_BASE_URL}${movie.poster_path}`
        : null;

    return (
        <div
            className="movie-card relative flex-shrink-0 w-36 md:w-44 rounded-md overflow-hidden bg-[#111120]"
            onClick={() => onClick?.(movie)}
            title={movie.title || movie.name}
        >
            {posterUrl ? (
                <img
                    src={posterUrl}
                    alt={movie.title || movie.name}
                    loading="lazy"
                    className="w-full h-full object-cover aspect-[2/3]"
                />
            ) : (
                <div className="w-full aspect-[2/3] flex flex-col items-center justify-center p-3 bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-center">
                    <span className="text-4xl mb-2">🎬</span>
                    <span className="text-xs text-gray-400 leading-tight">
                        {movie.title || movie.name}
                    </span>
                </div>
            )}

            {/* Rating overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                <p className="text-white text-xs font-semibold leading-tight line-clamp-2 mb-1">
                    {movie.title || movie.name}
                </p>
                <div className="flex items-center gap-1">
                    <span className="rating-badge text-xs">
                        ⭐ {movie.vote_average?.toFixed(1)}
                    </span>
                    <span className="text-gray-400 text-xs">
                        {movie.release_date?.split('-')[0]}
                    </span>
                </div>
            </div>
        </div>
    );
}
