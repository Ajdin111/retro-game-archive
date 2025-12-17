import { useState, useEffect } from 'react';
import { gamesAPI, favoritesAPI } from '../services/api';
import Navbar from '../components/Navbar';
import GameCard from '../components/GameCard';

export function FavoritesPage({ onLogout, currentUser }) {
  const [favoriteGames, setFavoriteGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        // Get user's favorite game IDs
        const favData = await favoritesAPI.getAll();
        const favoriteIds = favData.gameIds || [];
        
        if (favoriteIds.length === 0) {
          setFavoriteGames([]);
          setLoading(false);
          return;
        }

        // Fetch all games
        const allGames = await gamesAPI.getAll();

        // Filter to only favorited games
        const favGames = allGames.filter((game) => favoriteIds.includes(game.id));
        setFavoriteGames(favGames);
        setLoading(false);
      } catch (error) {
        console.error('Error loading favorites:', error);
        setLoading(false);
      }
    };

    loadFavorites();

    // Refresh favorites every 2 seconds to catch changes
    const interval = setInterval(loadFavorites, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="mb-4 flex items-center gap-3">
            <span className="text-5xl">❤️</span>
            <span className="bg-gradient-to-r from-[#ff10f0] to-[#b537f2] bg-clip-text text-transparent">
              Your Favorites
            </span>
          </h1>
          <p className="text-gray-400">
            {favoriteGames.length > 0
              ? `You have ${favoriteGames.length} favorite ${favoriteGames.length === 1 ? 'game' : 'games'}`
              : 'No favorites yet. Start exploring and add some games to your collection!'}
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-pulse">❤️</div>
              <p className="text-gray-400">Loading favorites...</p>
            </div>
          </div>
        ) : favoriteGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favoriteGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative mb-8">
              <div className="text-9xl text-[#ff10f0]/20">💔</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl text-[#ff10f0]/40 animate-pulse">❤️</div>
              </div>
            </div>
            <p className="text-gray-500 text-center max-w-md text-lg">
              Your favorites collection is empty. Browse the games page and click the heart icon 
              to add games you love!
            </p>
            
             <a href="/games"
              className="mt-8 px-8 py-4 bg-gradient-to-r from-[#ff10f0] to-[#b537f2] rounded-2xl hover:shadow-2xl hover:shadow-[#ff10f0]/50 transition-all duration-300"
            >
              Browse Games
            </a>
          </div>
        )}
      </div>
    </div>
  );
}