'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import { GENRES } from '@/utils/constants';
import { FiUpload } from 'react-icons/fi';

function UploadContent() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: '',
    genre: [],
    releaseDate: '',
  });
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleGenreChange = (genre) => {
    setFormData((prev) => {
      const genres = prev.genre.includes(genre)
        ? prev.genre.filter((g) => g !== genre)
        : [...prev.genre, genre];
      return { ...prev, genre: genres };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setUploading(true);

    try {
      // Validate
      if (!videoFile || !thumbnailFile) {
        setError('Please select both video and thumbnail files');
        setUploading(false);
        return;
      }

      if (formData.genre.length === 0) {
        setError('Please select at least one genre');
        setUploading(false);
        return;
      }

      // Upload video
      setUploadProgress('Uploading video...');
      const videoFormData = new FormData();
      videoFormData.append('video', videoFile);
      const videoResponse = await api.post('/upload/video', videoFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const videoUrl = videoResponse.data.data.url;

      // Upload thumbnail
      setUploadProgress('Uploading thumbnail...');
      const thumbnailFormData = new FormData();
      thumbnailFormData.append('thumbnail', thumbnailFile);
      const thumbnailResponse = await api.post('/upload/thumbnail', thumbnailFormData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const thumbnailUrl = thumbnailResponse.data.data.url;

      // Create movie
      setUploadProgress('Creating movie entry...');
      await api.post('/movies', {
        ...formData,
        videoUrl,
        thumbnailUrl,
        duration: parseInt(formData.duration),
      });

      // Success - redirect to admin movies page
      router.push('/admin/movies');
    } catch (err) {
      console.error('Upload error:', err);
      setError(err.response?.data?.message || 'Failed to upload movie');
      setUploading(false);
      setUploadProgress('');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Upload New Movie</h1>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-500 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="max-w-3xl">
        <div className="bg-secondary p-6 rounded-lg space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Movie Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
              className="input-field"
              placeholder="Enter movie title"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              rows={4}
              className="input-field"
              placeholder="Enter movie description"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Duration (in seconds) *
            </label>
            <input
              type="number"
              name="duration"
              value={formData.duration}
              onChange={handleInputChange}
              required
              min="1"
              className="input-field"
              placeholder="e.g., 7200 for 2 hours"
            />
          </div>

          {/* Release Date */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Release Date *
            </label>
            <input
              type="date"
              name="releaseDate"
              value={formData.releaseDate}
              onChange={handleInputChange}
              required
              className="input-field"
            />
          </div>

          {/* Genre */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Genres * (Select at least one)
            </label>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  type="button"
                  onClick={() => handleGenreChange(genre)}
                  className={`px-4 py-2 rounded transition ${
                    formData.genre.includes(genre)
                      ? 'bg-primary text-white'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          {/* Video File */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Video File *
            </label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files[0])}
              required
              className="w-full text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-primary file:text-white file:cursor-pointer hover:file:bg-red-700"
            />
          </div>

          {/* Thumbnail File */}
          <div>
            <label className="block text-sm font-medium mb-2">
              Thumbnail Image *
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnailFile(e.target.files[0])}
              required
              className="w-full text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-primary file:text-white file:cursor-pointer hover:file:bg-red-700"
            />
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="bg-gray-700 p-4 rounded">
              <div className="flex items-center space-x-3">
                <div className="spinner"></div>
                <span>{uploadProgress}</span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={uploading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <FiUpload />
            <span>{uploading ? 'Uploading...' : 'Upload Movie'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function Upload() {
  return (
    <ProtectedRoute adminOnly={true}>
      <UploadContent />
    </ProtectedRoute>
  );
}
