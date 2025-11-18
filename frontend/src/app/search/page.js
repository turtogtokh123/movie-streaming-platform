'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import api from '@/lib/api';
import MovieCard from '@/components/MovieCard';
import SearchBar from '@/components/SearchBar';

export default function Search() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (query) {
      searchMovies();
    }
  }, [query]);

  const searchMovies = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.get(`/movies/search?q=${encodeURIComponent(query)}`);
      setMovies(response.data.data);
    } catch (err) {
      setError('Failed to search movies');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Search Movies</h1>

      {/* Search Bar */}
      <div className="mb-12">
        <SearchBar />
      </div>

      {/* Search Results */}
      {query && (
        <>
          <div className="mb-6">
            <h2 className="text-2xl font-semibold">
              Search results for: <span className="text-primary">"{query}"</span>
            </h2>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="spinner"></div>
            </div>
          ) : error ? (
            <div className="bg-red-500/20 border border-red-500 text-red-500 px-4 py-3 rounded">
              {error}
            </div>
          ) : movies.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-400">
                No movies found for "{query}".
              </p>
              <p className="text-gray-500 mt-2">Try searching with different keywords.</p>
            </div>
          ) : (
            <>
              <p className="text-gray-400 mb-6">
                Found {movies.length} movie{movies.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {movies.map((movie) => (
                  <MovieCard key={movie._id} movie={movie} />
                ))}
              </div>
            </>
          )}
        </>
      )}

      {!query && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl">Enter a search term to find movies.</p>
        </div>
      )}
    </div>
  );
}
