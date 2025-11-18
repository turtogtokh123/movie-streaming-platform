/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['*.b-cdn.net'], // Allow images from Bunny.net CDN
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.b-cdn.net',
      },
    ],
  },
};

module.exports = nextConfig;
