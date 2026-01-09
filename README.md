# User Authentication System

A full-stack authentication system built with **React, Node.js, Express, MongoDB, and JWT**.  
This project implements a production-style authentication flow with secure credential handling, protected routes, and persistent user state.

---

## Project Overview

This application demonstrates how real-world web apps handle user authentication and authorization.  
The backend provides a secure API for authentication and user data, while the frontend consumes these APIs and manages authentication state using React Context.

The project is structured as a **monorepo** containing both backend and frontend code.

---

## Features

### Authentication
- User signup and login
- Secure password hashing using **bcrypt**
- JWT-based authentication
- Role stored per user (default: `user`)
- Logout functionality

### Authorization
- Protected routes on the frontend
- JWT verification middleware on the backend
- Authenticated user profile endpoint

### Frontend
- Login, Signup, and Dashboard pages
- Persistent auth state using React Context
- Protected routing using a custom `PrivateRoute`
- Clean, responsive UI

### Backend
- Modular MVC-style structure
- Centralized error handling
- Environment-based configuration
- MongoDB integration via Mongoose

---

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- CORS
- Nodemon (development)

### Frontend
- React (Vite)
- React Router
- Context API
- Axios

---

## Project Structure
user-auth-system/
├── src/ # Backend
│ ├── config/
│ │ └── database.js
│ ├── controllers/
│ │ ├── authController.js
│ │ └── userController.js
│ ├── middleware/
│ │ ├── auth.js
│ │ └── errorHandler.js
│ ├── models/
│ │ └── user.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── userRoutes.js
│ ├── app.js
│ └── server.js
│
├── user-auth-system-frontend/ # Frontend
│ ├── src/
│ │ ├── components/
│ │ │ └── PrivateRoute.jsx
│ │ ├── context/
│ │ │ └── AuthContext.jsx
│ │ ├── pages/
│ │ │ ├── Login.jsx
│ │ │ ├── Signup.jsx
│ │ │ ├── Dashboard.jsx
│ │ │ └── Home.jsx
│ │ ├── services/
│ │ │ └── api.js
│ │ ├── App.jsx
│ │ └── main.jsx
│ ├── index.html
│ └── package.json
│
├── .gitignore
├── package.json
└── README.md


---

## Authentication Flow

1. User submits signup or login form from the frontend
2. Frontend sends credentials to backend API
3. Passwords are hashed using bcrypt before storage
4. On successful login, a JWT is issued
5. JWT is stored in frontend auth context
6. Protected routes verify authentication before rendering
7. Authenticated user profile is fetched and displayed on dashboard

---

## Backend API Endpoints

These routes are implemented in the Express backend and are consumed by the frontend over HTTP.  
They handle authentication, authorization, and user data.

### Authentication Routes
| Method | Endpoint | Description |
|------|---------|------------|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and issue JWT |

### User Routes
| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/api/user/me` | Get authenticated user profile (protected) |

### Utility Routes
| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/health` | Server health check |

---

## Frontend Routes

These routes are handled client-side using **React Router**.  
They control navigation and UI rendering in the browser.

| Route | Access | Description |
|------|--------|------------|
| `/` | Public | Home page |
| `/signup` | Public | User registration page |
| `/login` | Public | User login page |
| `/dashboard` | Protected | User dashboard (authenticated users only) |
| `*` | Public | Redirects to home page |

Protected routes are enforced using a custom `PrivateRoute` component that checks authentication state via React Context.

---

## Getting Started (Local Setup)

### 1️⃣ Clone the Repository
- bash
git clone https://github.com/<your-username>/user-auth-system.git
cd user-auth-system 

### 2️⃣ Backend Setup
npm install
npm run dev

Create a .env file in the root directory:
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000

Backend runs on:
http://localhost:5000

### 3️⃣ Frontend Setup
cd user-auth-system-frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173

---

## Limitations & Future Improvements

- Refresh token implementation for improved session security
- Email verification during signup
- Password reset and recovery flow
- Role-based authorization (admin-level features)
- Rate limiting on authentication endpoints to prevent abuse
- Production deployment using Render (backend) and Vercel (frontend)

---

## What This Project Demonstrates

- Real-world authentication architecture
- Secure credential handling with hashing and tokens
- JWT-based authorization patterns
- Protected frontend routing
- Global authentication state using React Context
- Backend middleware design and request lifecycle
- Full-stack debugging and frontend–backend integration
- Clean Git usage and professional project structure 

---

## Notes

- Environment variables are excluded from version control
- `node_modules` directories are not committed
- This project is intended for learning and portfolio demonstration purposes

---

### Connect
Feel free to explore the repo and connect with me on [LinkedIn](https://www.linkedin.com/in/diya-menghani/) if you have any feedback, suggestions, or would like to collaborate!
If you have any feedback, ideas, or would like to collaborate!

#### Tags
#Authentication #JWT #React #NodeJS #Express #MongoDB #full-stack #protected-routes #portfolio-project
