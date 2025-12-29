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

// Delete user account
router.delete('/account', verifyToken, async (req, res) => {
  try {
    const userId = req.user.uid;
    
    // Delete user's data from all collections
    const batch = db.batch();
    
    // 1. Delete user document
    const userRef = db.collection('users').doc(userId);
    batch.delete(userRef);
    
    // 2. Delete user's favorites
    const favoritesRef = db.collection('favorites').doc(userId);
    batch.delete(favoritesRef);
    
    // 3. Delete user's ratings
    const ratingsSnapshot = await db.collection('ratings')
      .where('userId', '==', userId)
      .get();
    ratingsSnapshot.forEach(doc => {
      batch.delete(doc.ref);
    });
    
    // 4. Delete user's comments
    const commentsSnapshot = await db.collection('comments')
      .where('userId', '==', userId)
      .get();
    commentsSnapshot.forEach(doc => {
      batch.delete(doc.ref);
    });
    
    // Commit all deletions
    await batch.commit();
    
    // 5. Delete user from Firebase Auth
    await auth.deleteUser(userId);
    
    res.json({ 
      message: 'Account deleted successfully',
      success: true 
    });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: 'Failed to delete account' });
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
    const favoritesCount = favoritesDoc.exists ? 
      (favoritesDoc.data().gameIds || []).length : 0;
    
    // Return public profile info
    res.json({
      uid: userData.uid,
      username: userData.username,
      role: userData.role,
      createdAt: userData.createdAt,
      favoritesCount
    });
  } catch (error) {
    console.error('Get public profile error:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

// Get user's favorite games
router.get('/:uid/favorites', async (req, res) => {
  try {
    const { uid } = req.params;
    
    const favoritesDoc = await db.collection('favorites').doc(uid).get();
    
    if (!favoritesDoc.exists) {
      return res.json({ gameIds: [] });
    }
    
    res.json(favoritesDoc.data());
  } catch (error) {
    console.error('Get user favorites error:', error);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

// Get public leaderboard
router.get('/public/leaderboard', async (req, res) => {
  try {
    const usersSnapshot = await db.collection('users').get();
    const leaderboard = [];

    for (const userDoc of usersSnapshot.docs) {
      const userData = userDoc.data();
      
      // Get favorites count
      const favDoc = await db.collection('favorites').doc(userDoc.id).get();
      const favoritesCount = favDoc.exists ? (favDoc.data().gameIds || []).length : 0;
      
      // Get ratings count
      const ratingsSnapshot = await db.collection('ratings')
        .where('userId', '==', userDoc.id)
        .get();
      const ratingsCount = ratingsSnapshot.size;
      
      leaderboard.push({
        uid: userData.uid,
        username: userData.username,
        role: userData.role,
        favoritesCount,
        ratingsCount,
        totalActivity: favoritesCount + ratingsCount
      });
    }
    
    // Sort by total activity
    leaderboard.sort((a, b) => b.totalActivity - a.totalActivity);
    
    res.json(leaderboard);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

module.exports = router;