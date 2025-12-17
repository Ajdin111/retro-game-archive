const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Get all games (public)
router.get('/', async (req, res) => {
  try {
    const gamesSnapshot = await db.collection('games').get();
    const games = gamesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    res.json(games);
  } catch (error) {
    console.error('Get games error:', error);
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

// Get single game (public)
router.get('/:id', async (req, res) => {
  try {
    const gameDoc = await db.collection('games').doc(req.params.id).get();
    
    if (!gameDoc.exists) {
      return res.status(404).json({ error: 'Game not found' });
    }
    
    res.json({ id: gameDoc.id, ...gameDoc.data() });
  } catch (error) {
    console.error('Get game error:', error);
    res.status(500).json({ error: 'Failed to fetch game' });
  }
});

// Add new game (admin only)
router.post('/', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { title, year, genre, description, imageUrl } = req.body;

    // Validation
    if (!title || !year || !genre || !description || !imageUrl) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newGame = {
      title,
      year: parseInt(year),
      genre,
      description,
      imageUrl,
      createdAt: new Date().toISOString()
    };

    const gameRef = await db.collection('games').add(newGame);
    
    res.status(201).json({ 
      id: gameRef.id,
      ...newGame,
      message: 'Game added successfully' 
    });
  } catch (error) {
    console.error('Add game error:', error);
    res.status(500).json({ error: 'Failed to add game' });
  }
});

// Update game (admin only)
router.put('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    const { title, year, genre, description, imageUrl } = req.body;
    
    const updateData = {
      title,
      year: parseInt(year),
      genre,
      description,
      imageUrl,
      updatedAt: new Date().toISOString()
    };

    await db.collection('games').doc(req.params.id).update(updateData);
    
    res.json({ 
      id: req.params.id,
      ...updateData,
      message: 'Game updated successfully' 
    });
  } catch (error) {
    console.error('Update game error:', error);
    res.status(500).json({ error: 'Failed to update game' });
  }
});

// Delete game (admin only)
router.delete('/:id', verifyToken, verifyAdmin, async (req, res) => {
  try {
    await db.collection('games').doc(req.params.id).delete();
    
    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    console.error('Delete game error:', error);
    res.status(500).json({ error: 'Failed to delete game' });
  }
});

module.exports = router;