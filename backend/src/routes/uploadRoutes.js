const express = require('express');
const multer = require('multer');
const { uploadVideo, uploadThumbnail } = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

const router = express.Router();

// Configure multer for file uploads (store in memory)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 1000 * 1024 * 1024, // 1000MB limit for videos
  },
});

// Protected admin routes
router.post('/video', protect, adminOnly, upload.single('video'), uploadVideo);
router.post('/thumbnail', protect, adminOnly, upload.single('thumbnail'), uploadThumbnail);

module.exports = router;
