const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// Get ratings for a game
router.get('/game/:gameId', async (req, res) => {
  try {
    const { gameId } = req.params;
    
    const ratingsSnapshot = await db
      .collection('ratings')
      .where('gameId', '==', gameId)
      .get();
    
    if (ratingsSnapshot.empty) {
      return res.json({
        averageRating: 0,
        totalRatings: 0,
        ratings: []
      });
    }
    
    const ratings = ratingsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Calculate average
    const sum = ratings.reduce((acc, rating) => acc + rating.rating, 0);
    const averageRating = sum / ratings.length;
    
    res.json({
      averageRating: Math.round(averageRating * 10) / 10,
      totalRatings: ratings.length,
      ratings
    });
  } catch (error) {
    console.error('Get ratings error:', error);
    res.status(500).json({ error: 'Failed to get ratings' });
  }
});

// Get user's rating for a game
router.get('/game/:gameId/user', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.user.uid;
    
    const ratingsSnapshot = await db
      .collection('ratings')
      .where('gameId', '==', gameId)
      .where('userId', '==', userId)
      .get();
    
    if (ratingsSnapshot.empty) {
      return res.json({ userRating: null });
    }
    
    const ratingDoc = ratingsSnapshot.docs[0];
    res.json({
      userRating: {
        id: ratingDoc.id,
        ...ratingDoc.data()
      }
    });
  } catch (error) {
    console.error('Get user rating error:', error);
    res.status(500).json({ error: 'Failed to get user rating' });
  }
});

// Add or update rating
router.post('/game/:gameId', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const { rating } = req.body;
    const userId = req.user.uid;
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }
    
    const existingRatingSnapshot = await db
      .collection('ratings')
      .where('gameId', '==', gameId)
      .where('userId', '==', userId)
      .get();
    
    if (!existingRatingSnapshot.empty) {
      const ratingDoc = existingRatingSnapshot.docs[0];
      await ratingDoc.ref.update({
        rating,
        updatedAt: new Date().toISOString()
      });
      
      return res.json({
        message: 'Rating updated successfully',
        rating: {
          id: ratingDoc.id,
          gameId,
          userId,
          rating,
          updatedAt: new Date().toISOString()
        }
      });
    }
    
    const newRating = {
      gameId,
      userId,
      rating,
      createdAt: new Date().toISOString()
    };
    
    const ratingRef = await db.collection('ratings').add(newRating);
    
    res.status(201).json({
      message: 'Rating added successfully',
      rating: {
        id: ratingRef.id,
        ...newRating
      }
    });
  } catch (error) {
    console.error('Add/Update rating error:', error);
    res.status(500).json({ error: 'Failed to save rating' });
  }
});

// Delete rating
router.delete('/game/:gameId', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const userId = req.user.uid;
    
    const ratingsSnapshot = await db
      .collection('ratings')
      .where('gameId', '==', gameId)
      .where('userId', '==', userId)
      .get();
    
    if (ratingsSnapshot.empty) {
      return res.status(404).json({ error: 'Rating not found' });
    }
    
    await ratingsSnapshot.docs[0].ref.delete();
    
    res.json({ message: 'Rating deleted successfully' });
  } catch (error) {
    console.error('Delete rating error:', error);
    res.status(500).json({ error: 'Failed to delete rating' });
  }
});

module.exports = router;