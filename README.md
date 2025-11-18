# Movie Streaming Platform (MovieFlix)

A complete full-stack Netflix-like movie streaming platform with user authentication, video player, admin panel, and Bunny.net CDN integration.

![Project Status](https://img.shields.io/badge/status-ready-brightgreen)
![License](https://img.shields.io/badge/license-ISC-blue)

## Overview

MovieFlix is a modern movie streaming web application that allows users to browse, search, and watch movies online. Administrators can upload and manage movies through an intuitive admin panel. The platform uses Bunny.net CDN for efficient video delivery.

## Features

### User Features
- User registration and authentication
- Browse movies with genre filters
- Search movies by title or description
- Watch movies with full-featured video player
- View movie details (description, duration, release date, views)
- Responsive design for all devices

### Admin Features
- Admin dashboard with statistics
- Upload videos to Bunny.net CDN
- Upload and manage movie thumbnails
- Add/edit movie metadata
- Delete movies
- View all uploaded movies

## Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Bunny.net** - CDN for video storage
- **Multer** - File upload handling

### Frontend
- **Next.js 14** - React framework
- **React 18** - UI library
- **TailwindCSS** - CSS framework
- **React Player** - Video player
- **Axios** - HTTP client
- **React Icons** - Icon library

## Project Structure

```
movie-streaming-platform/
├── backend/
│   ├── src/
│   │   ├── config/          # Database & Bunny.net config
│   │   ├── models/          # Mongoose models
│   │   ├── controllers/     # Route controllers
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Auth & Admin middleware
│   │   └── server.js        # Express server
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── app/             # Next.js pages
│   │   ├── components/      # React components
│   │   ├── context/         # Auth context
│   │   ├── lib/             # API utilities
│   │   └── utils/           # Helper functions
│   ├── package.json
│   ├── .env.local.example
│   └── README.md
│
└── README.md (this file)
```

## Quick Start

### Prerequisites

Make sure you have the following installed:
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Bunny.net account with Storage Zone

### 1. Clone the Repository

```bash
git clone <repository-url>
cd movie-streaming-platform
```

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# Required variables:
# - MONGODB_URI
# - JWT_SECRET
# - BUNNY_API_KEY
# - BUNNY_STORAGE_ZONE
# - BUNNY_CDN_HOSTNAME

# Start the server
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Navigate to frontend (from project root)
cd frontend

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local

# Edit .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:3000`

## Environment Variables

### Backend (.env)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/moviedb
JWT_SECRET=your_super_secret_jwt_key
BUNNY_API_KEY=your_bunny_api_key
BUNNY_STORAGE_ZONE=your_storage_zone_name
BUNNY_CDN_HOSTNAME=your_cdn_hostname.b-cdn.net
```

### Frontend (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Setting Up Bunny.net

1. Create a Bunny.net account at https://bunny.net
2. Create a new Storage Zone
3. Note your Storage Zone name
4. Get your API key from Account Settings
5. Your CDN hostname will be in format: `{storage-zone-name}.b-cdn.net`
6. Update backend `.env` with these credentials

## Creating an Admin User

To access admin features:

1. Register a user through the frontend
2. Connect to MongoDB:
```bash
mongosh
use moviedb
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```
3. Login with this account to access admin panel

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Movies
- `GET /api/movies` - Get all movies (with pagination)
- `GET /api/movies/:id` - Get single movie
- `GET /api/movies/search?q=keyword` - Search movies
- `GET /api/movies/genre/:genre` - Get movies by genre
- `POST /api/movies` - Create movie (Admin)
- `PUT /api/movies/:id` - Update movie (Admin)
- `DELETE /api/movies/:id` - Delete movie (Admin)
- `PUT /api/movies/:id/view` - Increment views

### Upload
- `POST /api/upload/video` - Upload video (Admin)
- `POST /api/upload/thumbnail` - Upload thumbnail (Admin)

## Usage Guide

### For Users

1. **Register**: Create an account from the homepage
2. **Browse**: Explore movies on the Browse page
3. **Search**: Use the search bar to find specific movies
4. **Watch**: Click on any movie to watch it
5. **Filter**: Use genre filters to find movies by category

### For Admins

1. **Access Admin Panel**: Navigate to `/admin/dashboard`
2. **Upload Movie**:
   - Go to `/admin/upload`
   - Fill in movie details
   - Select video and thumbnail files
   - Click "Upload Movie"
3. **Manage Movies**:
   - Go to `/admin/movies`
   - View all uploaded movies
   - Delete movies as needed

## Screenshots & Features

### User Interface
- Modern Netflix-inspired dark theme
- Smooth animations and transitions
- Responsive design (mobile, tablet, desktop)
- Intuitive navigation

### Video Player
- Play/pause controls
- Seek functionality
- Volume control
- Fullscreen mode
- Mobile-friendly

### Admin Panel
- Clean dashboard with statistics
- Easy-to-use upload interface
- Movie management table
- One-click delete with confirmation

## Development

### Backend Development

```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development

```bash
cd frontend
npm run dev  # Hot reload enabled
```

### Production Build

```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npm start
```

## Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- Role-based access control (User/Admin)
- Input validation
- CORS enabled
- Secure file upload handling

## Performance

- Efficient video delivery via Bunny.net CDN
- Lazy loading for images
- Pagination for large datasets
- Code splitting with Next.js
- Optimized bundle size
- Responsive images

## Testing

Before uploading real movies, test with:
- Short video files (< 100MB) for faster uploads
- Sample thumbnail images
- Test admin functions (upload, delete)
- Verify video playback on different devices

## Troubleshooting

### Backend Issues

**MongoDB Connection Failed:**
- Verify MongoDB is running
- Check MONGODB_URI in `.env`

**Bunny.net Upload Failed:**
- Verify API key and storage zone name
- Check file size limits
- Ensure proper permissions

### Frontend Issues

**API Requests Failing:**
- Check backend is running on port 5000
- Verify NEXT_PUBLIC_API_URL is correct
- Check CORS settings

**Video Not Playing:**
- Verify video URL is accessible
- Check Bunny.net CDN configuration
- Try different browser

## Future Enhancements

Potential features to add:
- User profiles and watchlists
- Movie ratings and reviews
- Continue watching functionality
- Multiple video quality options
- Subtitle support
- Payment integration
- Social sharing features
- Advanced analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

ISC

## Support

For issues and questions:
- Check the README files in `backend/` and `frontend/` directories
- Review the troubleshooting section
- Create an issue in the repository

## Acknowledgments

- Netflix for design inspiration
- Bunny.net for CDN services
- The open-source community

---

**Built with ❤️ using Node.js, React, and Next.js**
