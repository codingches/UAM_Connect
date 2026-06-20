# UAM Connect - Backend API

FastAPI backend for the UAM Connect university student connection app.

## Features

- JWT Authentication (register/login)
- User Profiles
- User Discovery (swipe through profiles)
- Like/Reject System with Match Detection
- Messaging System for Matches
- PostgreSQL Database
- CORS Support

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update:

```bash
DATABASE_URL=postgresql://user:password@localhost/uam_connect
SECRET_KEY=your-secret-key-change-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 3. Run the Server

```bash
uvicorn main:app --reload
```

Server will be available at `http://localhost:8000`

## API Documentation

Interactive API docs available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user info

### Profile
- `GET /profile/me/profile` - Get your profile
- `PUT /profile/me` - Update your profile
- `GET /profile/{user_id}` - Get another user's profile

### Discovery
- `GET /discover/users` - Get users to discover (exclude liked/matched)
- `POST /discover/like` - Like a user
- `POST /discover/reject` - Reject a user

### Matches
- `GET /matches/` - Get all matches
- `GET /matches/{match_id}/messages` - Get messages in a match
- `POST /matches/{match_id}/messages` - Send a message
- `DELETE /matches/{match_id}` - Unmatch/delete a connection

## Database Models

- **User**: Student profile with email, username, bio, interests
- **Match**: Connection between two users (mutual likes)
- **Message**: Messages between matched users

## Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected endpoints with dependency injection
- CORS middleware for frontend integration