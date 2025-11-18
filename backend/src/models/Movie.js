const mongoose = require('mongoose');

/**
 * Movie Schema
 * Defines the structure for movie documents in MongoDB
 */
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a movie title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a movie description'],
  },
  videoUrl: {
    type: String,
    required: [true, 'Please provide a video URL'],
  },
  thumbnailUrl: {
    type: String,
    required: [true, 'Please provide a thumbnail URL'],
  },
  duration: {
    type: Number,
    required: [true, 'Please provide video duration in seconds'],
  },
  genre: {
    type: [String],
    required: [true, 'Please provide at least one genre'],
    validate: {
      validator: function (v) {
        return v && v.length > 0;
      },
      message: 'A movie must have at least one genre',
    },
  },
  releaseDate: {
    type: Date,
    required: [true, 'Please provide a release date'],
  },
  views: {
    type: Number,
    default: 0,
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

/**
 * Update the updatedAt field before saving
 */
movieSchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

/**
 * Create index for text search on title and description
 */
movieSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Movie', movieSchema);
