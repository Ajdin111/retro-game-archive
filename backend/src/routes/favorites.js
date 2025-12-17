const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// Get user's favorites
router.get('/', verifyToken, async (req, res) => {
  try {
    const favDoc = await db.collection('favorites').doc(req.user.uid).get();
    
    if (!favDoc.exists) {
      return res.json({ gameIds: [] });
    }
    
    res.json(favDoc.data());
  } catch (error) {
    console.error('Get favorites error:', error);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

// Add game to favorites
router.post('/:gameId', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const favRef = db.collection('favorites').doc(req.user.uid);
    
    const favDoc = await favRef.get();
    let gameIds = [];
    
    if (favDoc.exists) {
      gameIds = favDoc.data().gameIds || [];
    }
    
    // Add if not already in favorites
    if (!gameIds.includes(gameId)) {
      gameIds.push(gameId);
      await favRef.set({ gameIds });
    }
    
    res.json({ gameIds, message: 'Added to favorites' });
  } catch (error) {
    console.error('Add favorite error:', error);
    res.status(500).json({ error: 'Failed to add favorite' });
  }
});

// Remove game from favorites
router.delete('/:gameId', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const favRef = db.collection('favorites').doc(req.user.uid);
    
    const favDoc = await favRef.get();
    
    if (!favDoc.exists) {
      return res.json({ gameIds: [], message: 'No favorites found' });
    }
    
    let gameIds = favDoc.data().gameIds || [];
    gameIds = gameIds.filter(id => id !== gameId);
    
    await favRef.set({ gameIds });
    
    res.json({ gameIds, message: 'Removed from favorites' });
  } catch (error) {
    console.error('Remove favorite error:', error);
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

// Toggle favorite
router.post('/:gameId/toggle', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const favRef = db.collection('favorites').doc(req.user.uid);
    
    const favDoc = await favRef.get();
    let gameIds = [];
    
    if (favDoc.exists) {
      gameIds = favDoc.data().gameIds || [];
    }
    
    // Toggle
    if (gameIds.includes(gameId)) {
      gameIds = gameIds.filter(id => id !== gameId);
    } else {
      gameIds.push(gameId);
    }
    
    await favRef.set({ gameIds });
    
    res.json({ 
      gameIds, 
      isFavorite: gameIds.includes(gameId),
      message: gameIds.includes(gameId) ? 'Added to favorites' : 'Removed from favorites'
    });
  } catch (error) {
    console.error('Toggle favorite error:', error);
    res.status(500).json({ error: 'Failed to toggle favorite' });
  }
});

module.exports = router;