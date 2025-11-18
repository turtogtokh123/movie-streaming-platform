'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import MovieCard from '@/components/MovieCard';
import { GENRES, MOVIES_PER_PAGE } from '@/utils/constants';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchMovies();
  }, [selectedGenre, page]);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const genreParam = selectedGenre ? `&genre=${selectedGenre}` : '';
      const response = await api.get(
        `/movies?page=${page}&limit=${MOVIES_PER_PAGE}${genreParam}`
      );
      setMovies(response.data.data);
      setTotalPages(response.data.pages);
    } catch (err) {
      setError('Failed to load movies');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
    setPage(1); // Reset to first page when genre changes
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Browse Movies</h1>

      {/* Genre Filter */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Filter by Genre</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleGenreChange('')}
            className={`px-4 py-2 rounded transition ${
              selectedGenre === ''
                ? 'bg-primary text-white'
                : 'bg-secondary hover:bg-gray-700'
            }`}
          >
            All
          </button>
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => handleGenreChange(genre)}
              className={`px-4 py-2 rounded transition ${
                selectedGenre === genre
                  ? 'bg-primary text-white'
                  : 'bg-secondary hover:bg-gray-700'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Movies Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="spinner"></div>
        </div>
      ) : error ? (
        <div className="bg-red-500/20 border border-red-500 text-red-500 px-4 py-3 rounded">
          {error}
        </div>
      ) : movies.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">
            No movies found {selectedGenre && `in ${selectedGenre} genre`}.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-4 mt-12">
              <button
                onClick={handlePrevPage}
                disabled={page === 1}
                className="flex items-center space-x-2 bg-secondary hover:bg-gray-700 px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <FiChevronLeft />
                <span>Previous</span>
              </button>
              <span className="text-gray-400">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={handleNextPage}
                disabled={page === totalPages}
                className="flex items-center space-x-2 bg-secondary hover:bg-gray-700 px-4 py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition"
              >
                <span>Next</span>
                <FiChevronRight />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
