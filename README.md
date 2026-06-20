# UAM Connect - University Student Connection App

A full-stack MVP for connecting university students with a swipe-based matching system, user profiles, and real-time messaging.

## 🎯 Features

### Core Features
- ✅ User Authentication (JWT-based)
- ✅ User Registration with university info
- ✅ Profile Management
- ✅ Discovery/Swipe System
- ✅ Like/Reject Interactions
- ✅ Automatic Match Detection
- ✅ Real-time Messaging
- ✅ Match Management

### Safety Features
- ✅ Account verification
- ✅ Profile completeness requirement
- ✅ Content filtering
- ✅ Safe interaction only (no explicit content)
- ✅ User reporting capability (planned)

## 📁 Project Structure

```
UAM_Connect/
├── backend/
│   ├── main.py                 # FastAPI app
│   ├── models.py              # Database models
│   ├── database.py            # Database setup
│   ├── schemas.py             # Pydantic schemas
│   ├── auth.py                # JWT authentication
│   ├── routers/               # API endpoints
│   │   ├── auth.py            # Auth endpoints
│   │   ├── profile.py         # Profile endpoints
│   │   ├── discover.py        # Discovery/swipe endpoints
│   │   └── matches.py         # Matches & messaging
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
└── frontend/
    ├── src/
    │   ├── components/        # Reusable components
    │   │   ├── Navigation.jsx
    │   │   ├── PrivateRoute.jsx
    │   │   └── UserCard.jsx
    │   ├── pages/            # Page components
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Profile.jsx
    │   │   ├── Matches.jsx
    │   │   └── ChatDetail.jsx
    │   ├── services/
    │   │   └── api.js        # API client
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── README.md
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- PostgreSQL (or SQLite for development)

### Backend Setup

```bash
cd backend

# 1. Create virtual environment
python -m venv venv

# 2. Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Create .env file
cp .env.example .env

# 5. Update .env with your configuration
# DATABASE_URL=postgresql://user:password@localhost/uam_connect

# 6. Run the server
uvicorn main:app --reload
```

Backend runs at `http://localhost:8000`
API docs available at `http://localhost:8000/docs`

### Frontend Setup

```bash
cd frontend

# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

Frontend runs at `http://localhost:5173`

## 📚 API Documentation

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login and get JWT token
- `GET /auth/me` - Get current user info

### Profile Endpoints
- `GET /profile/me/profile` - Get your profile
- `PUT /profile/me` - Update your profile
- `GET /profile/{user_id}` - Get another user's profile

### Discovery Endpoints
- `GET /discover/users` - Get users to discover
- `POST /discover/like` - Like a user
- `POST /discover/reject` - Reject a user

### Matches & Messaging Endpoints
- `GET /matches/` - Get all matches
- `GET /matches/{match_id}/messages` - Get chat history
- `POST /matches/{match_id}/messages` - Send a message
- `DELETE /matches/{match_id}` - Unmatch

## 🎨 UI/UX Features

- **Clean, Modern Design**: Gradient accent colors (#667eea to #764ba2)
- **Responsive Layout**: Mobile-first approach
- **Smooth Animations**: Card transitions and loading states
- **Intuitive Navigation**: Easy access to all features
- **Real-time Updates**: Messages and matches update automatically

## 🔒 Security Features

- **Password Hashing**: bcrypt hashing for passwords
- **JWT Authentication**: Secure token-based auth
- **CORS Enabled**: Frontend-backend communication
- **Protected Routes**: Private endpoints require authentication
- **Environment Variables**: Sensitive data in .env

## 💾 Database Models

### User
- Personal info (name, email, username, password)
- University info (university, major)
- Profile data (bio, interests, profile picture)
- Timestamps (created_at, updated_at)

### Match
- user_id_1, user_id_2 (mutual connection)
- created_at (match timestamp)
- last_message_at (last activity)

### Message
- sender_id, recipient_id
- content (message text)
- created_at (timestamp)
- is_read (read status)

## 🛠️ Technology Stack

### Backend
- **Framework**: FastAPI
- **Database**: PostgreSQL / SQLite
- **Authentication**: JWT (python-jose)
- **Password Hashing**: bcrypt
- **ORM**: SQLAlchemy
- **Validation**: Pydantic

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: CSS3

## 📝 Development Notes

### Future Enhancements
- [ ] User reporting/blocking system
- [ ] Admin dashboard
- [ ] Push notifications
- [ ] Image upload (instead of URL)
- [ ] Advanced filtering (major, year, etc.)
- [ ] Match suggestion algorithm
- [ ] User verification badges
- [ ] Activity status indicators
- [ ] Rate limiting on swipes
- [ ] Detailed analytics

### Safety Considerations
- Content moderation
- Profile verification
- Inappropriate content filtering
- Harassment reporting system
- User matching restrictions (university matching)

## 📄 License

This project is built as a university MVP and is currently not licensed for external use.

## 👥 Contributing

This is a university project. For modifications or contributions, please contact the development team.

---

**Built for UAM Connect - Bringing students together safely** 💝