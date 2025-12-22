const express = require('express');
const router = express.Router();
const { db, auth } = require('../config/firebase');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Get user profile
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const userDoc = await db.collection('users').doc(req.user.uid).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Get favorites count
    const favDoc = await db.collection('favorites').doc(req.user.uid).get();
    const favoritesCount = favDoc.exists ? (favDoc.data().gameIds || []).length : 0;
    
    res.json({
      ...userDoc.data(),
      favoritesCount
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Update user profile
router.put('/profile', verifyToken, async (req, res) => {
  try {
    const { username } = req.body;
    
    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }
    
    await db.collection('users').doc(req.user.uid).update({
      username,
      updatedAt: new Date().toISOString()
    });
    
    res.json({ message: 'Profile updated successfully', username });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Get all users (admin only)
router.get('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const usersSnapshot = await db.collection('users').get();
    const users = usersSnapshot.docs.map(doc => ({
      uid: doc.id,
      ...doc.data()
    }));
    
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Make user admin (admin only)
router.put('/:uid/make-admin', verifyToken, verifyAdmin, async (req, res) => {
  try {
    await db.collection('users').doc(req.params.uid).update({
      role: 'admin'
    });
    
    res.json({ message: 'User is now an admin' });
  } catch (error) {
    console.error('Make admin error:', error);
    res.status(500).json({ error: 'Failed to update user role' });
  }
});

// Get public user profile by ID
router.get('/:uid', async (req, res) => {
  try {
    const { uid } = req.params;
    
    // Get user data
    const userDoc = await db.collection('users').doc(uid).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = userDoc.data();
    
    // Get user's favorites count
    const favoritesDoc = await db.collection('favorites').doc(uid).get();
    const favoritesCount = favoritesDoc.exists ? (favoritesDoc.data().gameIds || []).length : 0;
    
    // Get user's ratings count
    const ratingsSnapshot = await db
      .collection('ratings')
      .where('userId', '==', uid)
      .get();
    const ratingsCount = ratingsSnapshot.size;
    
    // Return public profile data (no sensitive info)
    res.json({
      uid: userData.uid,
      username: userData.username,
      createdAt: userData.createdAt,
      favoritesCount,
      ratingsCount,
      role: userData.role
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({ error: 'Failed to get user profile' });
  }
});

// Get user's favorite games
router.get('/:uid/favorites', async (req, res) => {
  try {
    const { uid } = req.params;
    
    // Get user's favorites
    const favoritesDoc = await db.collection('favorites').doc(uid).get();
    
    if (!favoritesDoc.exists) {
      return res.json({ gameIds: [] });
    }
    
    const gameIds = favoritesDoc.data().gameIds || [];
    res.json({ gameIds });
  } catch (error) {
    console.error('Get user favorites error:', error);
    res.status(500).json({ error: 'Failed to get user favorites' });
  }
});

// Get top users (leaderboard)
router.get('/public/leaderboard', async (req, res) => {
  try {
    // Get all users
    const usersSnapshot = await db.collection('users').get();
    
    // Get stats for each user
    const usersWithStats = await Promise.all(
      usersSnapshot.docs.map(async (userDoc) => {
        const userData = userDoc.data();
        
        // Get favorites count
        const favoritesDoc = await db.collection('favorites').doc(userData.uid).get();
        const favoritesCount = favoritesDoc.exists ? (favoritesDoc.data().gameIds || []).length : 0;
        
        // Get ratings count
        const ratingsSnapshot = await db
          .collection('ratings')
          .where('userId', '==', userData.uid)
          .get();
        const ratingsCount = ratingsSnapshot.size;
        
        return {
          uid: userData.uid,
          username: userData.username,
          createdAt: userData.createdAt,
          favoritesCount,
          ratingsCount,
          totalActivity: favoritesCount + ratingsCount
        };
      })
    );
    
    // Sort by total activity
    const leaderboard = usersWithStats
      .sort((a, b) => b.totalActivity - a.totalActivity)
      .slice(0, 10); // Top 10 users
    
    res.json({ leaderboard });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to get leaderboard' });
  }
});

module.exports = router;