'use client';

import Link from 'next/link';
import { FiPlay, FiEye } from 'react-icons/fi';

export default function MovieCard({ movie }) {
  return (
    <Link href={`/movies/${movie._id}`}>
      <div className="movie-card group relative">
        {/* Thumbnail */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.thumbnailUrl}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <FiPlay className="text-white text-5xl" />
          </div>
        </div>

        {/* Movie Info */}
        <div className="p-4">
          <h3 className="font-bold text-lg mb-2 truncate">{movie.title}</h3>
          <p className="text-gray-400 text-sm mb-2 line-clamp-2">
            {movie.description}
          </p>

          {/* Genre Tags */}
          <div className="flex flex-wrap gap-1 mb-2">
            {movie.genre.slice(0, 2).map((genre, index) => (
              <span
                key={index}
                className="text-xs bg-gray-700 px-2 py-1 rounded"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Views */}
          <div className="flex items-center space-x-1 text-gray-400 text-sm">
            <FiEye />
            <span>{movie.views.toLocaleString()} views</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
