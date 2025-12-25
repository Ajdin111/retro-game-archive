const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken } = require('../middleware/auth');

// Get all comments for a game
router.get('/game/:gameId', async (req, res) => {
  try {
    const { gameId } = req.params;
    
    const commentsSnapshot = await db
      .collection('comments')
      .where('gameId', '==', gameId)
      .get();

    const comments = [];
    for (const doc of commentsSnapshot.docs) {
      const commentData = doc.data();
      
      // Get user data for each comment
      const userDoc = await db.collection('users').doc(commentData.userId).get();
      const userData = userDoc.exists ? userDoc.data() : null;

      comments.push({
        id: doc.id,
        ...commentData,
        user: userData ? {
          uid: userData.uid,
          username: userData.username,
          email: userData.email
        } : null
      });
    }

    // Sort by createdAt in JavaScript instead of Firestore (no index needed)
    comments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(comments);
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});

// Add a comment to a game
router.post('/game/:gameId', verifyToken, async (req, res) => {
  try {
    const { gameId } = req.params;
    const { text } = req.body;
    const userId = req.user.uid;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'Comment text is required' });
    }

    if (text.length > 500) {
      return res.status(400).json({ error: 'Comment must be 500 characters or less' });
    }

    // Check if game exists
    const gameDoc = await db.collection('games').doc(gameId).get();
    if (!gameDoc.exists) {
      return res.status(404).json({ error: 'Game not found' });
    }

    // Get user data
    const userDoc = await db.collection('users').doc(userId).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User not found' });
    }

    const userData = userDoc.data();

    const commentData = {
      gameId,
      userId,
      text: text.trim(),
      createdAt: new Date().toISOString()
    };

    const commentRef = await db.collection('comments').add(commentData);

    res.status(201).json({
      id: commentRef.id,
      ...commentData,
      user: {
        uid: userData.uid,
        username: userData.username,
        email: userData.email
      }
    });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

// Delete a comment
router.delete('/:commentId', verifyToken, async (req, res) => {
  try {
    const { commentId } = req.params;
    const userId = req.user.uid;

    const commentDoc = await db.collection('comments').doc(commentId).get();

    if (!commentDoc.exists) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    const commentData = commentDoc.data();

    // Only allow user to delete their own comments (or admin)
    const userDoc = await db.collection('users').doc(userId).get();
    const isAdmin = userDoc.exists && userDoc.data().role === 'admin';

    if (commentData.userId !== userId && !isAdmin) {
      return res.status(403).json({ error: 'Not authorized to delete this comment' });
    }

    await db.collection('comments').doc(commentId).delete();

    res.json({ message: 'Comment deleted successfully' });
  } catch (error) {
    console.error('Error deleting comment:', error);
    res.status(500).json({ error: 'Failed to delete comment' });
  }
});

module.exports = router;