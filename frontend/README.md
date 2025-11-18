# Movie Streaming Platform - Frontend

Frontend application for the Movie Streaming Platform built with Next.js 14, React, and TailwindCSS.

## Features

- Responsive, Netflix-style UI
- User authentication (login/register)
- Browse movies with genre filters
- Search functionality
- Video player with controls
- Admin dashboard for movie management
- Admin upload interface for videos and thumbnails
- Modern dark theme design
- Smooth animations and transitions

## Tech Stack

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Player** - Video player component
- **React Icons** - Icon library

## Prerequisites

Before running this application, make sure you have:

- Node.js (v16 or higher)
- npm or yarn
- Backend API running (see backend README)

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the frontend root directory:
```bash
cp .env.local.example .env.local
```

4. Update the `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Running the Application

### Development Mode
```bash
npm run dev
```

The application will start on `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.js              # Root layout
│   │   ├── page.js                # Home page
│   │   ├── globals.css            # Global styles
│   │   ├── login/page.js          # Login page
│   │   ├── register/page.js       # Register page
│   │   ├── movies/
│   │   │   ├── page.js            # Browse movies
│   │   │   └── [id]/page.js       # Movie player
│   │   ├── search/page.js         # Search page
│   │   └── admin/
│   │       ├── dashboard/page.js  # Admin dashboard
│   │       ├── upload/page.js     # Upload movie
│   │       └── movies/page.js     # Manage movies
│   ├── components/
│   │   ├── Header.js              # Navigation header
│   │   ├── Footer.js              # Footer
│   │   ├── MovieCard.js           # Movie card component
│   │   ├── VideoPlayer.js         # Video player
│   │   ├── SearchBar.js           # Search input
│   │   └── ProtectedRoute.js      # Route protection
│   ├── lib/
│   │   └── api.js                 # Axios instance
│   ├── context/
│   │   └── AuthContext.js         # Auth state management
│   └── utils/
│       └── constants.js           # App constants
├── public/
│   └── images/
├── .env.local
├── .env.local.example
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Available Pages

### Public Pages

- **/** - Home page with featured movies
- **/movies** - Browse all movies with genre filters and pagination
- **/movies/[id]** - Watch movie with player and related movies
- **/search** - Search movies by title or description
- **/login** - User login
- **/register** - User registration

### Admin Pages (Requires Admin Role)

- **/admin/dashboard** - Admin dashboard with statistics
- **/admin/upload** - Upload new movies with metadata
- **/admin/movies** - Manage all movies (view, delete)

## Key Features Explained

### Authentication

The app uses JWT-based authentication with the following flow:

1. User registers or logs in
2. Backend returns JWT token
3. Token is stored in localStorage
4. Token is attached to all API requests via Axios interceptor
5. Protected routes check for valid token

### Video Player

- Uses React Player for video playback
- Supports play, pause, seek, volume control, and fullscreen
- Automatically increments view count when movie is played
- Responsive design for mobile and desktop

### Admin Features

Admins can:
- Upload video files to Bunny.net CDN
- Upload thumbnail images
- Add movie metadata (title, description, genre, etc.)
- View all uploaded movies in a table
- Delete movies from both database and CDN
- View statistics (total movies, total views)

### Search & Filtering

- Real-time search across movie titles and descriptions
- Filter movies by genre
- Pagination for browse page (12 movies per page)
- Related movies based on genre

## Styling

The app uses a custom Netflix-inspired dark theme:

- **Primary Color**: #E50914 (Netflix Red)
- **Secondary**: #221f1f
- **Dark Background**: #141414

Custom TailwindCSS classes are defined in `globals.css`:
- `.btn-primary` - Primary button style
- `.btn-secondary` - Secondary button style
- `.input-field` - Input field style
- `.movie-card` - Movie card with hover effects
- `.spinner` - Loading spinner

## API Integration

All API calls are made through the centralized `api.js` file:

```javascript
import api from '@/lib/api';

// Example GET request
const movies = await api.get('/movies');

// Example POST request
const result = await api.post('/auth/login', { email, password });
```

The API instance automatically:
- Adds base URL from environment variable
- Attaches JWT token to requests
- Handles 401 errors (redirects to login)

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| NEXT_PUBLIC_API_URL | Backend API base URL | http://localhost:5000/api |

## Creating an Admin User

To access admin features, you need an admin account:

1. Register a normal user account
2. Update the user's role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```
3. Login with the admin account

## Development Tips

### Hot Reload
Next.js automatically reloads when you save changes to files.

### Debugging
- Check browser console for errors
- Check Network tab for API requests
- Verify backend is running on correct port

### Common Issues

**Images not loading:**
- Verify Bunny.net CDN hostname is correct
- Check `next.config.js` image domains configuration

**API requests failing:**
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check backend is running
- Verify CORS is enabled on backend

**Authentication not working:**
- Clear localStorage and try again
- Check JWT token is being sent in headers
- Verify backend JWT_SECRET matches

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance Optimization

- Images are lazy-loaded
- Code splitting with Next.js App Router
- Optimized bundle size
- Responsive images for different screen sizes

## License

ISC
