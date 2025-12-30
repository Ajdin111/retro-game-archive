const express = require('express');
const router = express.Router();
const { db, auth } = require('../config/firebase');
const { verifyToken, verifyAdmin, verifySuperAdmin } = require('../middleware/auth');
router.get('/profile', verifyToken, async (req, res) => {
  try {
    const userDoc = await db.collection('users').doc(req.user.uid).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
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
router.delete('/account', verifyToken, async (req, res) => {
  try {
    const userId = req.user.uid;
    const batch = db.batch();
    const userRef = db.collection('users').doc(userId);
    batch.delete(userRef);
    const favoritesRef = db.collection('favorites').doc(userId);
    batch.delete(favoritesRef);
    const ratingsSnapshot = await db.collection('ratings')
      .where('userId', '==', userId)
      .get();
    ratingsSnapshot.forEach(doc => {
      batch.delete(doc.ref);
    });
    const commentsSnapshot = await db.collection('comments')
      .where('userId', '==', userId)
      .get();
    commentsSnapshot.forEach(doc => {
      batch.delete(doc.ref);
    });
    await batch.commit();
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
router.put('/:uid/promote-admin', verifyToken, verifySuperAdmin, async (req, res) => {
  try {
    const { uid } = req.params;
    const userDoc = await db.collection('users').doc(uid).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = userDoc.data();
    if (userData.role === 'superadmin') {
      return res.status(400).json({ error: 'Cannot modify superadmin role' });
    }
    await db.collection('users').doc(uid).update({
      role: 'admin',
      updatedAt: new Date().toISOString()
    });
    
    res.json({ message: 'User promoted to admin successfully' });
  } catch (error) {
    console.error('Promote admin error:', error);
    res.status(500).json({ error: 'Failed to promote user' });
  }
});
router.put('/:uid/demote-admin', verifyToken, verifySuperAdmin, async (req, res) => {
  try {
    const { uid } = req.params;
    const userDoc = await db.collection('users').doc(uid).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = userDoc.data();
    if (userData.role === 'superadmin') {
      return res.status(400).json({ error: 'Cannot modify superadmin role' });
    }
    if (uid === req.user.uid) {
      return res.status(400).json({ error: 'Cannot demote yourself' });
    }
    await db.collection('users').doc(uid).update({
      role: 'user',
      updatedAt: new Date().toISOString()
    });
    
    res.json({ message: 'Admin demoted to user successfully' });
  } catch (error) {
    console.error('Demote admin error:', error);
    res.status(500).json({ error: 'Failed to demote user' });
  }
});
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
router.get('/:uid', async (req, res) => {
  try {
    const { uid } = req.params;
    const userDoc = await db.collection('users').doc(uid).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    const userData = userDoc.data();
    const favoritesDoc = await db.collection('favorites').doc(uid).get();
    const favoritesCount = favoritesDoc.exists ? 
      (favoritesDoc.data().gameIds || []).length : 0;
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
router.get('/public/leaderboard', async (req, res) => {
  try {
    const usersSnapshot = await db.collection('users').get();
    const leaderboard = [];

    for (const userDoc of usersSnapshot.docs) {
      const userData = userDoc.data();
      const favDoc = await db.collection('favorites').doc(userDoc.id).get();
      const favoritesCount = favDoc.exists ? (favDoc.data().gameIds || []).length : 0;
      const ratingsSnapshot = await db.collection('ratings')
        .where('userId', '==', userDoc.id)
        .get();
      const ratingsCount = ratingsSnapshot.size || 0;
      const fav = Number(favoritesCount) || 0;
      const rat = Number(ratingsCount) || 0;
      const total = fav + rat;
      
      leaderboard.push({
        uid: userData.uid,
        username: userData.username,
        role: userData.role,
        favoritesCount: fav,
        ratingsCount: rat,
        totalActivity: total
      });
    }
    leaderboard.sort((a, b) => b.totalActivity - a.totalActivity);
    
    res.json({ leaderboard });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

module.exports = router;