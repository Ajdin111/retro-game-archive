const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));
app.use(express.json());

// Import routes
const authRoutes = require('./routes/auth');
const gamesRoutes = require('./routes/games');
const favoritesRoutes = require('./routes/favorites');
const usersRoutes = require('./routes/users');
const ratingsRoutes = require('./routes/ratings');
const commentsRoutes = require('./routes/comments'); // NEW

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/games', gamesRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/ratings', ratingsRoutes);
app.use('/api/comments', commentsRoutes); // NEW

app.get('/', (req, res) => {
  res.json({ 
    message: '🎮 Retro Game Archive API is running!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      games: '/api/games',
      favorites: '/api/favorites',
      users: '/api/users',
      ratings: '/api/ratings',
      comments: '/api/comments' // NEW
    }
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📡 Accepting requests from ${process.env.FRONTEND_URL}`);
  console.log(`\n📋 Available routes:`);
  console.log(`   - POST   /api/auth/register`);
  console.log(`   - POST   /api/auth/login`);
  console.log(`   - GET    /api/auth/me`);
  console.log(`   - GET    /api/games`);
  console.log(`   - GET    /api/games/:id`);
  console.log(`   - POST   /api/games (admin)`);
  console.log(`   - PUT    /api/games/:id (admin)`);
  console.log(`   - DELETE /api/games/:id (admin)`);
  console.log(`   - GET    /api/favorites`);
  console.log(`   - POST   /api/favorites/:gameId`);
  console.log(`   - DELETE /api/favorites/:gameId`);
  console.log(`   - POST   /api/favorites/:gameId/toggle`);
  console.log(`   - GET    /api/users/profile`);
  console.log(`   - PUT    /api/users/profile`);
  console.log(`   - GET    /api/users (admin)`);
  console.log(`   - PUT    /api/users/:uid/make-admin (admin)`);
  console.log(`   - GET    /api/ratings/game/:gameId`);
  console.log(`   - GET    /api/ratings/game/:gameId/user`);
  console.log(`   - POST   /api/ratings/game/:gameId`);
  console.log(`   - DELETE /api/ratings/game/:gameId`);
  console.log(`   - GET    /api/comments/game/:gameId`); // NEW
  console.log(`   - POST   /api/comments/game/:gameId`); // NEW
  console.log(`   - DELETE /api/comments/:commentId\n`); // NEW
});