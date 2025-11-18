# Movie Streaming Platform - Backend API

Backend API for the Movie Streaming Platform built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT tokens
- Admin role-based access control
- Movie CRUD operations
- Video and thumbnail upload to Bunny.net CDN
- Search and filter movies
- View count tracking
- RESTful API design

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Axios** - HTTP client for Bunny.net API
- **Bunny.net** - CDN for video storage

## Prerequisites

Before running this application, make sure you have:

- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Bunny.net account with Storage Zone configured

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend root directory:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/moviedb
JWT_SECRET=your_super_secret_jwt_key_change_this
BUNNY_API_KEY=your_bunny_api_key
BUNNY_STORAGE_ZONE=your_storage_zone_name
BUNNY_CDN_HOSTNAME=your_cdn_hostname.b-cdn.net
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |

### Movie Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/movies` | Get all movies (paginated) | Public |
| GET | `/api/movies/:id` | Get single movie | Public |
| GET | `/api/movies/search?q=keyword` | Search movies | Public |
| GET | `/api/movies/genre/:genre` | Get movies by genre | Public |
| POST | `/api/movies` | Create new movie | Admin |
| PUT | `/api/movies/:id` | Update movie | Admin |
| DELETE | `/api/movies/:id` | Delete movie | Admin |
| PUT | `/api/movies/:id/view` | Increment view count | Public |

### Upload Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/upload/video` | Upload video to Bunny.net | Admin |
| POST | `/api/upload/thumbnail` | Upload thumbnail to Bunny.net | Admin |

## Request Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Movie (Admin)
```bash
POST /api/movies
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Inception",
  "description": "A mind-bending thriller",
  "videoUrl": "https://cdn.example.com/videos/inception.mp4",
  "thumbnailUrl": "https://cdn.example.com/thumbnails/inception.jpg",
  "duration": 8880,
  "genre": ["Action", "Sci-Fi", "Thriller"],
  "releaseDate": "2010-07-16"
}
```

### Upload Video (Admin)
```bash
POST /api/upload/video
Authorization: Bearer <your_jwt_token>
Content-Type: multipart/form-data

{
  "video": <file>
}
```

## Database Models

### User Model
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  role: String (user|admin),
  createdAt: Date
}
```

### Movie Model
```javascript
{
  title: String,
  description: String,
  videoUrl: String,
  thumbnailUrl: String,
  duration: Number (seconds),
  genre: [String],
  releaseDate: Date,
  views: Number,
  uploadedBy: ObjectId (User),
  createdAt: Date,
  updatedAt: Date
}
```

## Bunny.net Integration

This application uses Bunny.net for video and thumbnail storage. To set up:

1. Create a Bunny.net account
2. Create a Storage Zone
3. Get your API key from the account settings
4. Update the `.env` file with your credentials

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error message here"
}
```

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected routes with middleware
- Role-based access control
- Input validation
- CORS enabled

## Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js
│   │   └── bunny.js
│   ├── models/
│   │   ├── User.js
│   │   └── Movie.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   └── uploadController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   └── uploadRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   └── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Creating an Admin User

To create an admin user, you can either:

1. Register a user normally and manually update the role in MongoDB:
```javascript
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

2. Or register with role parameter (if you modify the registration to allow it):
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "admin123",
  "role": "admin"
}
```

## License

ISC
