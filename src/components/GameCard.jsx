import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { favoritesAPI, ratingsAPI } from '../services/api';
import StarRating from './StarRating';

function GameCard({ game }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ratings, setRatings] = useState({ averageRating: 0, totalRatings: 0 });

  useEffect(() => {
    const loadFavoriteStatus = async () => {
      try {
        const data = await favoritesAPI.getAll();
        setIsFavorite(data.gameIds.includes(game.id));
      } catch (error) {
        console.error('Error loading favorite status:', error);
      }
    };

    loadFavoriteStatus();
  }, [game.id]);

  useEffect(() => {
    const loadRatings = async () => {
      try {
        const data = await ratingsAPI.getGameRatings(game.id);
        setRatings(data);
      } catch (error) {
        console.error('Error loading ratings:', error);
      }
    };

    loadRatings();
  }, [game.id]);

  const handleToggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    setLoading(true);
    try {
      const data = await favoritesAPI.toggle(game.id);
      setIsFavorite(data.isFavorite);
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Link to={`/game/${game.id}`}>
      <div className="relative bg-[#1a1a2e] rounded-2xl overflow-hidden border border-[#b537f2]/20 hover:border-[#b537f2]/60 hover:shadow-xl hover:shadow-[#b537f2]/30 transition-all duration-300 cursor-pointer group h-full flex flex-col">
        <div className="relative h-48 overflow-hidden flex-shrink-0">
          <img
            src={game.imageUrl}
            alt={game.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] to-transparent opacity-60" />
          
          <button
            onClick={handleToggleFavorite}
            disabled={loading}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full backdrop-blur-sm transition-all duration-300 flex items-center justify-center ${
              isFavorite
                ? 'bg-[#ff10f0]/80 text-white scale-110'
                : 'bg-black/40 text-gray-400 hover:text-[#ff10f0] hover:bg-[#ff10f0]/20 hover:scale-110'
            } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <span className="text-xl leading-none">{isFavorite ? '❤️' : '🤍'}</span>
          </button>
        </div>

        <div className="p-4 flex-grow flex flex-col">
          <h3 className="mb-2 text-white group-hover:text-[#b537f2] transition-colors duration-300 font-semibold h-14 flex items-center line-clamp-2">
            {game.title}
          </h3>
          
          <div className="mt-auto space-y-2">
            {ratings.totalRatings > 0 && (
              <div className="flex items-center gap-2">
                <StarRating rating={ratings.averageRating} readonly size="small" />
                <span className="text-[#ffd700] text-sm font-semibold">
                  {ratings.averageRating.toFixed(1)}
                </span>
                <span className="text-gray-500 text-xs">
                  ({ratings.totalRatings})
                </span>
              </div>
            )}
            
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">{game.year}</span>
              <span className="px-3 py-1 bg-[#b537f2]/20 text-[#b537f2] rounded-full border border-[#b537f2]/30 text-sm">
                {game.genre}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default GameCard;