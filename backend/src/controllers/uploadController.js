const axios = require('axios');
const bunnyConfig = require('../config/bunny');

/**
 * Upload file to Bunny.net CDN
 * @param {Buffer} fileBuffer - File buffer to upload
 * @param {String} filename - Name of the file
 * @param {String} folder - Folder path (e.g., 'videos' or 'thumbnails')
 */
const uploadToBunny = async (fileBuffer, filename, folder = '') => {
  try {
    const path = folder ? `${folder}/${filename}` : filename;
    const url = `${bunnyConfig.storageEndpoint}/${bunnyConfig.storageZone}/${path}`;

    await axios.put(url, fileBuffer, {
      headers: {
        AccessKey: bunnyConfig.apiKey,
        'Content-Type': 'application/octet-stream',
      },
      maxBodyLength: Infinity,
      maxContentLength: Infinity,
    });

    // Return the CDN URL
    const cdnUrl = `https://${bunnyConfig.cdnHostname}/${path}`;
    return cdnUrl;
  } catch (error) {
    console.error('Bunny upload error:', error.response?.data || error.message);
    throw new Error('Failed to upload file to Bunny.net');
  }
};

/**
 * Delete file from Bunny.net CDN
 * @param {String} filename - Name of the file to delete
 * @param {String} folder - Folder path
 */
const deleteFromBunny = async (filename, folder = '') => {
  try {
    const path = folder ? `${folder}/${filename}` : filename;
    const url = `${bunnyConfig.storageEndpoint}/${bunnyConfig.storageZone}/${path}`;

    await axios.delete(url, {
      headers: {
        AccessKey: bunnyConfig.apiKey,
      },
    });

    return true;
  } catch (error) {
    console.error('Bunny delete error:', error.response?.data || error.message);
    throw new Error('Failed to delete file from Bunny.net');
  }
};

/**
 * @desc    Upload video to Bunny.net
 * @route   POST /api/upload/video
 * @access  Private/Admin
 */
const uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a video file',
      });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = req.file.originalname.replace(/\s+/g, '-');
    const filename = `${timestamp}-${originalName}`;

    // Upload to Bunny.net in 'videos' folder
    const cdnUrl = await uploadToBunny(req.file.buffer, filename, 'videos');

    res.status(200).json({
      success: true,
      data: {
        url: cdnUrl,
        filename: filename,
      },
    });
  } catch (error) {
    console.error('Upload video error:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading video',
      error: error.message,
    });
  }
};

/**
 * @desc    Upload thumbnail to Bunny.net
 * @route   POST /api/upload/thumbnail
 * @access  Private/Admin
 */
const uploadThumbnail = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a thumbnail image',
      });
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a valid image file (JPEG, PNG, or WebP)',
      });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const originalName = req.file.originalname.replace(/\s+/g, '-');
    const filename = `${timestamp}-${originalName}`;

    // Upload to Bunny.net in 'thumbnails' folder
    const cdnUrl = await uploadToBunny(req.file.buffer, filename, 'thumbnails');

    res.status(200).json({
      success: true,
      data: {
        url: cdnUrl,
        filename: filename,
      },
    });
  } catch (error) {
    console.error('Upload thumbnail error:', error);
    res.status(500).json({
      success: false,
      message: 'Error uploading thumbnail',
      error: error.message,
    });
  }
};

module.exports = {
  uploadVideo,
  uploadThumbnail,
  uploadToBunny,
  deleteFromBunny,
};
