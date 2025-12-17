import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { db } from './firebase';

// Get user's favorites
export async function getUserFavorites(userId) {
  try {
    const favDoc = await getDoc(doc(db, 'favorites', userId));
    if (favDoc.exists()) {
      return favDoc.data().gameIds || [];
    }
    return [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
}

// Add game to favorites
export async function addFavorite(userId, gameId) {
  try {
    const favRef = doc(db, 'favorites', userId);
    const favDoc = await getDoc(favRef);
    
    if (favDoc.exists()) {
      const currentFavorites = favDoc.data().gameIds || [];
      if (!currentFavorites.includes(gameId)) {
        await updateDoc(favRef, {
          gameIds: [...currentFavorites, gameId]
        });
      }
    } else {
      await setDoc(favRef, {
        gameIds: [gameId]
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Error adding favorite:', error);
    return { success: false, error: error.message };
  }
}

// Remove game from favorites
export async function removeFavorite(userId, gameId) {
  try {
    const favRef = doc(db, 'favorites', userId);
    const favDoc = await getDoc(favRef);
    
    if (favDoc.exists()) {
      const currentFavorites = favDoc.data().gameIds || [];
      await updateDoc(favRef, {
        gameIds: currentFavorites.filter(id => id !== gameId)
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Error removing favorite:', error);
    return { success: false, error: error.message };
  }
}

// Toggle favorite
export async function toggleFavorite(userId, gameId) {
  try {
    const favorites = await getUserFavorites(userId);
    
    if (favorites.includes(gameId)) {
      return await removeFavorite(userId, gameId);
    } else {
      return await addFavorite(userId, gameId);
    }
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return { success: false, error: error.message };
  }
}