'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import { FiFilm, FiEye, FiUpload, FiList } from 'react-icons/fi';

function DashboardContent() {
  const [stats, setStats] = useState({
    totalMovies: 0,
    totalViews: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/movies');
      const movies = response.data.data;
      const totalViews = movies.reduce((sum, movie) => sum + movie.views, 0);

      setStats({
        totalMovies: response.data.total || movies.length,
        totalViews,
      });
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-secondary p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 mb-2">Total Movies</p>
              <p className="text-4xl font-bold">
                {loading ? '...' : stats.totalMovies}
              </p>
            </div>
            <FiFilm className="text-5xl text-primary" />
          </div>
        </div>

        <div className="bg-secondary p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 mb-2">Total Views</p>
              <p className="text-4xl font-bold">
                {loading ? '...' : stats.totalViews.toLocaleString()}
              </p>
            </div>
            <FiEye className="text-5xl text-primary" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-secondary p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/admin/upload"
            className="flex items-center space-x-3 bg-primary hover:bg-red-700 p-4 rounded transition"
          >
            <FiUpload className="text-2xl" />
            <span className="font-semibold">Upload New Movie</span>
          </Link>
          <Link
            href="/admin/movies"
            className="flex items-center space-x-3 bg-gray-700 hover:bg-gray-600 p-4 rounded transition"
          >
            <FiList className="text-2xl" />
            <span className="font-semibold">Manage Movies</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute adminOnly={true}>
      <DashboardContent />
    </ProtectedRoute>
  );
}
