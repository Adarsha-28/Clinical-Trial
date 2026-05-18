# PharmaLock - Secure Clinical Trial Data Platform

## Sprint 1: Authentication System

A secure MERN stack application with session-based authentication for managing clinical trial data.

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB Atlas, express-session, bcrypt, mongoose
- **Frontend**: React.js, React Router, Axios
- **Security**: Session-based authentication, password hashing, httpOnly cookies

## Project Structure

```
PharmaLock/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   └── Dashboard.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   └── index.js
    └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
copy .env.example .env
```

4. Update `.env` with your MongoDB Atlas credentials:
```
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/pharmalock?retryWrites=true&w=majority
SESSION_SECRET=your_super_secret_session_key_change_this_in_production
NODE_ENV=development
```

5. Start the backend server:
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Researcher"
}

Response: 201 Created
{
  "message": "Registration successful",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Researcher"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Researcher"
  }
}
```

#### Get Current User (Protected)
```
GET /api/auth/me
Cookie: connect.sid=...

Response: 200 OK
{
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Researcher",
    "createdAt": "..."
  }
}
```

#### Logout
```
POST /api/auth/logout
Cookie: connect.sid=...

Response: 200 OK
{
  "message": "Logout successful"
}
```

## Features Implemented

### Backend
- ✅ Express server with CORS configuration
- ✅ MongoDB Atlas connection
- ✅ User model with role-based fields
- ✅ Password hashing with bcrypt
- ✅ Session-based authentication with express-session
- ✅ Secure session cookies (httpOnly, secure flag)
- ✅ Authentication middleware for protected routes
- ✅ Complete auth API endpoints

### Frontend
- ✅ Login page with email/password form
- ✅ Register page with name, email, password, and role selection
- ✅ Dashboard showing user info and logout
- ✅ Protected routes
- ✅ Automatic redirect after login
- ✅ API service with axios

### Security
- ✅ Password hashing (bcrypt with salt rounds: 10)
- ✅ Session-based authentication
- ✅ httpOnly cookies
- ✅ Secure flag for production
- ✅ Session timeout (7 days)
- ✅ Protected API routes

## User Roles

- **Admin**: Full system access
- **Researcher**: Clinical trial data management
- **Sponsor**: Trial oversight and reporting

## Testing the Application

1. Start both backend and frontend servers
2. Open browser to `http://localhost:3000`
3. Register a new user with any role
4. Login with the registered credentials
5. View dashboard with user information
6. Test logout functionality

## MongoDB Atlas Setup

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster (free tier available)
3. Create database user with username and password
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get connection string and update `.env` file

## Session Configuration

- **Store**: MongoDB (using connect-mongo)
- **Cookie Max Age**: 7 days
- **httpOnly**: true (prevents XSS attacks)
- **secure**: true in production (HTTPS only)
- **Session Secret**: Strong random string (change in production)

## Next Steps (Future Sprints)

- Role-based authorization
- Clinical trial data management
- File upload for trial documents
- Audit logging
- Password reset functionality
- Email verification

## License

MIT
