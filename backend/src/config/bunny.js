/**
 * Bunny.net CDN Configuration
 * Contains all configuration for Bunny.net storage and CDN
 */
const bunnyConfig = {
  apiKey: process.env.BUNNY_STORAGE_PASSWORD, // Storage Zone Password (NOT Account API Key)
  storageZone: process.env.BUNNY_STORAGE_ZONE,
  cdnHostname: process.env.BUNNY_CDN_HOSTNAME,
  storageEndpoint: process.env.BUNNY_STORAGE_ENDPOINT || 'https://storage.bunnycdn.com',
};

module.exports = bunnyConfig;
