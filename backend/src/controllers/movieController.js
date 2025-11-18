const Movie = require('../models/Movie');

/**
 * @desc    Get all movies with pagination and filters
 * @route   GET /api/movies
 * @access  Public
 */
const getMovies = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    // Build query object for filters
    let query = {};

    // Filter by genre if provided
    if (req.query.genre) {
      query.genre = { $in: [req.query.genre] };
    }

    // Get total count for pagination
    const total = await Movie.countDocuments(query);

    // Get movies with pagination
    const movies = await Movie.find(query)
      .populate('uploadedBy', 'username')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: movies.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: movies,
    });
  } catch (error) {
    console.error('Get movies error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching movies',
      error: error.message,
    });
  }
};

/**
 * @desc    Get single movie by ID
 * @route   GET /api/movies/:id
 * @access  Public
 */
const getMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id).populate(
      'uploadedBy',
      'username email'
    );

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    res.status(200).json({
      success: true,
      data: movie,
    });
  } catch (error) {
    console.error('Get movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching movie',
      error: error.message,
    });
  }
};

/**
 * @desc    Search movies by title or description
 * @route   GET /api/movies/search?q=keyword
 * @access  Public
 */
const searchMovies = async (req, res) => {
  try {
    const keyword = req.query.q;

    if (!keyword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a search keyword',
      });
    }

    const movies = await Movie.find({
      $or: [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
      ],
    })
      .populate('uploadedBy', 'username')
      .sort({ createdAt: -1 })
      .limit(20);

    res.status(200).json({
      success: true,
      count: movies.length,
      data: movies,
    });
  } catch (error) {
    console.error('Search movies error:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching movies',
      error: error.message,
    });
  }
};

/**
 * @desc    Get movies by genre
 * @route   GET /api/movies/genre/:genre
 * @access  Public
 */
const getMoviesByGenre = async (req, res) => {
  try {
    const { genre } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const query = { genre: { $in: [genre] } };
    const total = await Movie.countDocuments(query);

    const movies = await Movie.find(query)
      .populate('uploadedBy', 'username')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: movies.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: movies,
    });
  } catch (error) {
    console.error('Get movies by genre error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching movies by genre',
      error: error.message,
    });
  }
};

/**
 * @desc    Create new movie
 * @route   POST /api/movies
 * @access  Private/Admin
 */
const createMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      videoUrl,
      thumbnailUrl,
      duration,
      genre,
      releaseDate,
    } = req.body;

    // Validation
    if (
      !title ||
      !description ||
      !videoUrl ||
      !thumbnailUrl ||
      !duration ||
      !genre ||
      !releaseDate
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create movie with uploadedBy field set to current user
    const movie = await Movie.create({
      title,
      description,
      videoUrl,
      thumbnailUrl,
      duration,
      genre,
      releaseDate,
      uploadedBy: req.user._id,
    });

    res.status(201).json({
      success: true,
      data: movie,
    });
  } catch (error) {
    console.error('Create movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating movie',
      error: error.message,
    });
  }
};

/**
 * @desc    Update movie
 * @route   PUT /api/movies/:id
 * @access  Private/Admin
 */
const updateMovie = async (req, res) => {
  try {
    let movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    // Update movie
    movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: movie,
    });
  } catch (error) {
    console.error('Update movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating movie',
      error: error.message,
    });
  }
};

/**
 * @desc    Delete movie
 * @route   DELETE /api/movies/:id
 * @access  Private/Admin
 */
const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    await movie.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Movie deleted successfully',
      data: {},
    });
  } catch (error) {
    console.error('Delete movie error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting movie',
      error: error.message,
    });
  }
};

/**
 * @desc    Increment movie view count
 * @route   PUT /api/movies/:id/view
 * @access  Public
 */
const incrementViews = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: 'Movie not found',
      });
    }

    movie.views += 1;
    await movie.save();

    res.status(200).json({
      success: true,
      data: {
        views: movie.views,
      },
    });
  } catch (error) {
    console.error('Increment views error:', error);
    res.status(500).json({
      success: false,
      message: 'Error incrementing views',
      error: error.message,
    });
  }
};

module.exports = {
  getMovies,
  getMovie,
  searchMovies,
  getMoviesByGenre,
  createMovie,
  updateMovie,
  deleteMovie,
  incrementViews,
};
