# 🎮 Retro Game Archive

A full-stack web application for exploring and rating classic retro video games.

## 🚀 Features

- **Browse Games**: Search, filter, and sort classic retro games
- **User Authentication**: Secure registration and login with JWT
- **Favorites System**: Save and manage your favorite games
- **Rating System**: Rate games with 5-star ratings
- **Admin Panel**: Add, edit, and delete games (admin only)
- **User Management**: Promote users to admin
- **Responsive Design**: Works on desktop and mobile

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router
- Axios
- Framer Motion
- Tailwind CSS
- Lucide Icons

**Backend:**
- Node.js
- Express.js
- Firebase Admin SDK
- JWT Authentication
- bcryptjs

**Database:**
- Firebase Firestore

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- Firebase project with Firestore enabled

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
PORT=3001
NODE_ENV=development
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
```

4. Add Firebase credentials:
   - Download `serviceAccountKey.json` from Firebase Console
   - Place it in: `backend/src/config/credentials/serviceAccountKey.json`

5. Start backend server:
```bash
npm run dev
```

Backend will run on: http://localhost:3001

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd ..
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on: http://localhost:5173

## 👤 Default Admin Account

To make yourself an admin:
1. Register a new account
2. Go to Firebase Console → Firestore Database
3. Find your user in the `users` collection
4. Change `role` field from `"user"` to `"admin"`

## 📁 Project Structure
```
retro-game-archive/
├── backend/
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── middleware/    # Auth middleware
│   │   ├── config/        # Firebase config
│   │   └── server.js      # Express server
│   └── package.json
├── src/
│   ├── components/        # React components
│   ├── pages/            # Page components
│   ├── services/         # API services
│   └── data/             # Static data
└── package.json
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Games
- `GET /api/games` - Get all games
- `GET /api/games/:id` - Get single game
- `POST /api/games` - Add game (admin)
- `PUT /api/games/:id` - Update game (admin)
- `DELETE /api/games/:id` - Delete game (admin)

### Favorites
- `GET /api/favorites` - Get user's favorites
- `POST /api/favorites/:gameId/toggle` - Toggle favorite

### Ratings
- `GET /api/ratings/game/:gameId` - Get game ratings
- `POST /api/ratings/game/:gameId` - Rate a game

### Users
- `GET /api/users/profile` - Get user profile
- `GET /api/users` - Get all users (admin)
- `PUT /api/users/:uid/make-admin` - Make user admin (admin)

## 📝 Database Collections

- `games` - Game information
- `users` - User accounts
- `favorites` - User favorites
- `ratings` - Game ratings

## 🔐 Security Notes

- Firebase service account key is NOT included in repository
- Environment variables are gitignored
- JWT tokens for authentication
- Admin-only routes protected by middleware

## 📄 License

This is a student project for educational purposes.
