const express = require('express');
const {
  getMovies,
  getMovie,
  searchMovies,
  getMoviesByGenre,
  createMovie,
  updateMovie,
  deleteMovie,
  incrementViews,
} = require('../controllers/movieController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

const router = express.Router();

// Public routes
router.get('/', getMovies);
router.get('/search', searchMovies);
router.get('/genre/:genre', getMoviesByGenre);
router.get('/:id', getMovie);
router.put('/:id/view', incrementViews);

// Protected admin routes
router.post('/', protect, adminOnly, createMovie);
router.put('/:id', protect, adminOnly, updateMovie);
router.delete('/:id', protect, adminOnly, deleteMovie);

module.exports = router;
