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

module.exports = router;