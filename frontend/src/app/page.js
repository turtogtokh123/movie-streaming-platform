'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import MovieCard from '@/components/MovieCard';
import SearchBar from '@/components/SearchBar';
import { FiPlay } from 'react-icons/fi';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await api.get('/movies?limit=8');
      setMovies(response.data.data);
    } catch (err) {
      setError('Failed to load movies');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-dark via-secondary to-dark py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Welcome to <span className="text-primary">MovieFlix</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Stream unlimited movies anytime, anywhere. Your ultimate entertainment destination.
          </p>
          <div className="mb-12">
            <SearchBar />
          </div>
          <Link href="/movies" className="btn-primary inline-flex items-center space-x-2 text-lg">
            <FiPlay />
            <span>Browse Movies</span>
          </Link>
        </div>
      </div>

      {/* Featured Movies Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Featured Movies</h2>
          <Link
            href="/movies"
            className="text-primary hover:underline transition"
          >
            View All
          </Link>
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
          <div className="text-center py-20 text-gray-400">
            <p className="text-xl">No movies available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-secondary py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to watch?
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Create an account and start streaming today.
          </p>
          <Link href="/register" className="btn-primary text-lg">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
