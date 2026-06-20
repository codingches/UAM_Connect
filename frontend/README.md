# UAM Connect - Frontend

React + Vite frontend for the university student connection app.

## Features

- User authentication (Login/Register)
- Discover and swipe through user profiles
- Like/Reject system
- Automatic match detection
- Real-time messaging
- User profile management
- Responsive design

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Server will run at `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navigation.jsx
│   ├── PrivateRoute.jsx
│   └── UserCard.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx   # Discover/Swipe
│   ├── Profile.jsx
│   ├── Matches.jsx
│   └── ChatDetail.jsx
├── services/           # API calls
│   └── api.js
├── App.jsx            # Main app component
├── index.css          # Global styles
└── main.jsx           # Entry point
```

## API Endpoints

The frontend connects to the backend API at `http://localhost:8000`. All API calls go through the `services/api.js` file.

## Key Features

### Discovery/Swiping Page
- Load list of available users
- Like/Reject functionality
- Automatic match detection
- Progress tracker

### Matches Page
- View all matches
- Quick access to messaging
- Unmatch functionality
- Last message timestamp

### Chat Page
- Real-time messaging
- Message history
- Timestamp for each message
- Auto-scroll to newest messages

### Profile Page
- View personal profile
- Edit profile information
- Add bio and interests
- Profile picture URL support

## Components

### UserCard
Displays a user profile card with:
- Profile picture or initials
- Name, university, major
- Bio
- Interests
- Like/Reject buttons

### Navigation
Sticky navigation bar with links to all main pages and logout button.

### PrivateRoute
Protected route component that redirects to login if not authenticated.

## Authentication

JWT tokens are stored in localStorage after login/registration. The token is automatically included in all API requests via the axios interceptor.

## Responsive Design

The app is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile devices

All components use media queries for mobile optimization.