'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import VideoPlayer from '@/components/VideoPlayer';
import MovieCard from '@/components/MovieCard';
import { FiCalendar, FiClock, FiEye } from 'react-icons/fi';

export default function MoviePlayer() {
  const params = useParams();
  const [movie, setMovie] = useState(null);
  const [relatedMovies, setRelatedMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchMovie();
    }
  }, [params.id]);

  const fetchMovie = async () => {
    try {
      // Fetch movie details
      const response = await api.get(`/movies/${params.id}`);
      setMovie(response.data.data);

      // Increment view count
      await api.put(`/movies/${params.id}/view`);

      // Fetch related movies (same genre)
      if (response.data.data.genre.length > 0) {
        const relatedResponse = await api.get(
          `/movies/genre/${response.data.data.genre[0]}?limit=4`
        );
        // Filter out current movie
        const filtered = relatedResponse.data.data.filter(
          (m) => m._id !== params.id
        );
        setRelatedMovies(filtered.slice(0, 4));
      }
    } catch (err) {
      setError('Failed to load movie');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-500/20 border border-red-500 text-red-500 px-4 py-3 rounded">
          {error || 'Movie not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Video Player Section */}
      <div className="bg-black">
        <div className="container mx-auto px-4 py-8">
          <VideoPlayer url={movie.videoUrl} />
        </div>
      </div>

      {/* Movie Details Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-4 text-gray-400 mb-6">
            <div className="flex items-center space-x-2">
              <FiCalendar />
              <span>{formatDate(movie.releaseDate)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiClock />
              <span>{formatDuration(movie.duration)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <FiEye />
              <span>{movie.views.toLocaleString()} views</span>
            </div>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genre.map((genre, index) => (
              <span
                key={index}
                className="bg-primary px-4 py-2 rounded font-semibold"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="bg-secondary p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4">Description</h2>
            <p className="text-gray-300 leading-relaxed">{movie.description}</p>
          </div>
        </div>

        {/* Related Movies */}
        {relatedMovies.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Related Movies</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {relatedMovies.map((relatedMovie) => (
                <MovieCard key={relatedMovie._id} movie={relatedMovie} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
