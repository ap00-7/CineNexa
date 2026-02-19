import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original/';
export const POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500/';

const tmdb = axios.create({
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
        language: 'en-US',
    },
});

/** Trending movies this week */
export const getTrending = () =>
    tmdb.get('/trending/movie/week').then((r) => r.data.results);

/** Top rated movies */
export const getTopRated = () =>
    tmdb.get('/movie/top_rated').then((r) => r.data.results);

/** Popular movies */
export const getPopular = () =>
    tmdb.get('/movie/popular').then((r) => r.data.results);

/** Upcoming movies */
export const getUpcoming = () =>
    tmdb.get('/movie/upcoming').then((r) => r.data.results);

/** Action movies */
export const getActionMovies = () =>
    tmdb.get('/discover/movie', { params: { with_genres: 28 } }).then((r) => r.data.results);

/** Search movies */
export const searchMovies = (query) =>
    tmdb
        .get('/search/movie', { params: { query, include_adult: false } })
        .then((r) => r.data.results);

export default tmdb;
