import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gamesAPI, favoritesAPI, ratingsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import StarRating from '../components/StarRating';
import {CommentsSection} from '../components/CommentsSection';

export function GameDetailsPage({ onLogout, currentUser }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [ratings, setRatings] = useState({ averageRating: 0, totalRatings: 0 });
  const [userRating, setUserRating] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(false);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const data = await gamesAPI.getOne(id);
        setGame(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching game:', error);
        setLoading(false);
      }
    };

    fetchGame();
  }, [id]);

  useEffect(() => {
    const loadFavoriteStatus = async () => {
      if (game) {
        try {
          const data = await favoritesAPI.getAll();
          setIsFavorite(data.gameIds.includes(game.id));
        } catch (error) {
          console.error('Error loading favorite status:', error);
        }
      }
    };

    loadFavoriteStatus();
  }, [game]);

  useEffect(() => {
    const loadRatings = async () => {
      if (game) {
        try {
          const ratingsData = await ratingsAPI.getGameRatings(game.id);
          setRatings(ratingsData);
          
          const userRatingData = await ratingsAPI.getUserRating(game.id);
          setUserRating(userRatingData.userRating?.rating || 0);
        } catch (error) {
          console.error('Error loading ratings:', error);
        }
      }
    };

    loadRatings();
  }, [game]);

  const handleToggleFavorite = async () => {
    setFavoriteLoading(true);
    try {
      const data = await favoritesAPI.toggle(game.id);
      setIsFavorite(data.isFavorite);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setFavoriteLoading(false);
    }
  };

  const handleRating = async (rating) => {
    setRatingLoading(true);
    try {
      if (rating === 0) {
        // Remove rating
        await ratingsAPI.deleteRating(id);
        setUserRating(0);
      } else {
        // Add/update rating
        await ratingsAPI.rateGame(id, rating);
        setUserRating(rating);
      }
      
      // Refresh ratings to update average
      const ratingsData = await ratingsAPI.getGameRatings(id);
      setRatings(ratingsData);
    } catch (error) {
      console.error('Error rating game:', error);
    } finally {
      setRatingLoading(false);
    }
  };
  
  // ADD THIS NEW FUNCTION


  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} currentUser={currentUser} />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-pulse">🎮</div>
            <p className="text-gray-400">Loading game...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} currentUser={currentUser} />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <p className="text-gray-400">Game not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <button
          onClick={() => navigate('/games')}
          className="mb-8 text-[#00f0ff] hover:text-[#b537f2] transition-colors duration-300"
        >
          ← Back to Games
        </button>

        <div className="bg-[#0a0a0f] rounded-3xl overflow-hidden border border-[#b537f2]/30 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left side - Image */}
            <div className="relative h-[500px] md:h-auto overflow-hidden">
              <img
                src={game.imageUrl}
                alt={game.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0a0f] opacity-50 md:opacity-100" />
            </div>

            {/* Right side - Info */}
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h1 className="mb-4 bg-gradient-to-r from-[#b537f2] to-[#00f0ff] bg-clip-text text-transparent">
                {game.title}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-2 bg-[#b537f2]/20 text-[#b537f2] rounded-xl border border-[#b537f2]/30">
                  {game.year}
                </span>
                <span className="px-4 py-2 bg-[#00f0ff]/20 text-[#00f0ff] rounded-xl border border-[#00f0ff]/30">
                  {game.genre}
                </span>
              </div>

              <p className="text-gray-300 mb-8 leading-relaxed">
                {game.description}
              </p>

              <div className="bg-[#1a1a2e] rounded-2xl p-6 border border-[#ffd700]/20 mb-8">
                <h3 className="text-lg font-semibold text-white mb-4">⭐ Rate This Game</h3>
                
                {ratings.totalRatings > 0 && (
                  <div className="mb-4 pb-4 border-b border-gray-700">
                    <div className="flex items-center gap-3 mb-2">
                      <StarRating rating={ratings.averageRating} readonly size="medium" />
                      <div>
                        <div className="text-2xl font-bold text-[#ffd700]">
                          {ratings.averageRating.toFixed(1)}
                        </div>
                        <div className="text-sm text-gray-400">
                          {ratings.totalRatings} {ratings.totalRatings === 1 ? 'rating' : 'ratings'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div>
  <div className="flex items-center justify-between mb-2">
    <p className="text-gray-400 text-sm">
      {userRating > 0 ? 'Your rating:' : 'Rate this game:'}
    </p>
                  </div>
                  
                  <StarRating 
                    rating={userRating} 
                    onRate={handleRating}
                    size="large"
                  />
                  
                  {ratingLoading && (
                    <p className="text-gray-500 text-sm mt-2">
                      {userRating > 0 ? 'Removing rating...' : 'Saving rating...'}
                    </p>
                  )}
                  
                  {userRating > 0 && !ratingLoading && (
                    <p className="text-[#39ff14] text-sm mt-2">
                      ✓ You rated this game {userRating} star{userRating !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={handleToggleFavorite}
                disabled={favoriteLoading}
                className={`flex items-center justify-center gap-3 px-8 py-4 rounded-xl transition-all duration-300 ${
                  isFavorite
                    ? 'bg-[#ff10f0]/20 text-[#ff10f0] border-2 border-[#ff10f0] neon-glow-pink'
                    : 'bg-[#1a1a2e] text-gray-300 border-2 border-[#b537f2]/30 hover:border-[#ff10f0] hover:text-[#ff10f0]'
                } ${favoriteLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {favoriteLoading ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span className="text-2xl">{isFavorite ? '❤️' : '🤍'}</span>
                    <span>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* NEW: Comments Section */}
        <div className="mt-8">
          <CommentsSection gameId={id} currentUser={currentUser} />
        </div>
      </div>
    </div>
  );
}