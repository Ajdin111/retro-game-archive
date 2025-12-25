import { useState, useEffect } from 'react';
import { gamesAPI, ratingsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import GameCard from '../components/GameCard';

export function GamesPage({ onLogout, currentUser }) {
  const [games, setGames] = useState([]);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');

  useEffect(() => {
    const fetchGamesWithRatings = async () => {
      try {
        // Fetch all games
        const gamesData = await gamesAPI.getAll();
        
        // Fetch ratings for each game
        const gamesWithRatings = await Promise.all(
          gamesData.map(async (game) => {
            try {
              const ratingsData = await ratingsAPI.getGameRatings(game.id);
              return {
                ...game,
                averageRating: ratingsData.averageRating || 0,
                totalRatings: ratingsData.totalRatings || 0
              };
            } catch (error) {
              console.error(`Error fetching ratings for game ${game.id}:`, error);
              return {
                ...game,
                averageRating: 0,
                totalRatings: 0
              };
            }
          })
        );
        
        setGames(gamesWithRatings);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching games:', error);
        setLoading(false);
      }
    };

    fetchGamesWithRatings();
  }, []);

  // Apply filters, search, and sorting
  useEffect(() => {
    let result = [...games];

    // Apply search filter
    if (searchTerm) {
      result = result.filter(game =>
        game.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply genre filter
    if (selectedGenre !== 'all') {
      result = result.filter(game => game.genre === selectedGenre);
    }

    // Apply sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.title.localeCompare(b.title);
        case 'name-desc':
          return b.title.localeCompare(a.title);
        case 'year-desc':
          return b.year - a.year;
        case 'year-asc':
          return a.year - b.year;
        case 'genre-asc':
          return a.genre.localeCompare(b.genre);
        case 'rating-desc':
          // Highest rating first
          return (b.averageRating || 0) - (a.averageRating || 0);
        case 'rating-asc':
          // Lowest rating first (but 0 ratings go to end)
          if (a.totalRatings === 0 && b.totalRatings === 0) return 0;
          if (a.totalRatings === 0) return 1;
          if (b.totalRatings === 0) return -1;
          return (a.averageRating || 0) - (b.averageRating || 0);
        default:
          return 0;
      }
    });

    setFilteredGames(result);
  }, [games, searchTerm, selectedGenre, sortBy]);

  // Rest of your component code stays the same...
  const genres = ['all', ...new Set(games.map(game => game.genre))].sort();

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedGenre('all');
    setSortBy('name-asc');
  };

  const hasActiveFilters = searchTerm !== '' || selectedGenre !== 'all' || sortBy !== 'name-asc';

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 retro-grid opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="mb-4 bg-gradient-to-r from-[#b537f2] via-[#00f0ff] to-[#ff10f0] bg-clip-text text-transparent">
            Explore Classic Retro Games
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Discover and save your favorite classic video games from the golden era of gaming.
            From arcade legends to console classics, explore the games that defined generations.
          </p>
        </div>
      </div>

      {/* Search, Filter & Sort Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="bg-[#1a1a2e] rounded-2xl p-6 border border-[#b537f2]/20">
          
          {/* Search Bar */}
          <div className="mb-4">
            <label htmlFor="search" className="block text-gray-300 mb-2 text-sm">
              🔍 Search Games
            </label>
            <div className="relative">
              <input
                type="text"
                id="search"
                placeholder="Search by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#b537f2]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#b537f2] focus:ring-2 focus:ring-[#b537f2]/20 transition-all duration-300"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#ff10f0] transition-colors"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Filter & Sort Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Genre Filter */}
            <div>
              <label htmlFor="genre" className="block text-gray-300 mb-2 text-sm">
                🎮 Genre
              </label>
              <select
                id="genre"
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#00f0ff]/30 rounded-xl text-white focus:outline-none focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/20 transition-all duration-300 cursor-pointer"
              >
                <option value="all">All Genres</option>
                {genres.filter(g => g !== 'all').map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label htmlFor="sort" className="block text-gray-300 mb-2 text-sm">
                ⬆️ Sort By
              </label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#ff10f0]/30 rounded-xl text-white focus:outline-none focus:border-[#ff10f0] focus:ring-2 focus:ring-[#ff10f0]/20 transition-all duration-300 cursor-pointer"
              >
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
                <option value="year-desc">Year (Newest First)</option>
                <option value="year-asc">Year (Oldest First)</option>
                <option value="genre-asc">Genre (A-Z)</option>
                <option value="rating-desc">⭐ Rating (Highest First)</option>
                <option value="rating-asc">⭐ Rating (Lowest First)</option>
              </select>
            </div>

            {/* Clear Filters Button */}
            <div>
              <label className="block text-gray-300 mb-2 text-sm opacity-0">Clear</label>
              <button
                onClick={clearFilters}
                disabled={!hasActiveFilters}
                className={`w-full px-6 py-3 rounded-xl border-2 transition-all duration-300 flex items-center justify-center gap-2 ${
                  hasActiveFilters
                    ? 'bg-[#ff10f0]/10 border-[#ff10f0] text-[#ff10f0] hover:bg-[#ff10f0]/20 cursor-pointer'
                    : 'bg-[#0a0a0f] border-gray-700 text-gray-600 cursor-not-allowed'
                }`}
              >
                <span>🔄</span>
                <span>Clear All Filters</span>
              </button>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-4 pt-4 border-t border-[#b537f2]/20">
            <p className="text-gray-400 text-sm">
              {loading ? (
                'Loading games...'
              ) : (
                <>
                  Showing <span className="text-[#00f0ff] font-semibold">{filteredGames.length}</span> of{' '}
                  <span className="text-[#b537f2] font-semibold">{games.length}</span> games
                  {searchTerm && (
                    <span className="text-gray-500"> • Searching for: "{searchTerm}"</span>
                  )}
                  {selectedGenre !== 'all' && (
                    <span className="text-gray-500"> • Genre: {selectedGenre}</span>
                  )}
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Games Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <div className="text-6xl mb-4 animate-pulse">🎮</div>
              <p className="text-gray-400">Loading games...</p>
            </div>
          </div>
        ) : filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredGames.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 opacity-50">🎮</div>
            <p className="text-gray-400 text-lg">No games found</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters</p>
            <button
              onClick={clearFilters}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-[#b537f2] to-[#ff10f0] rounded-xl hover:shadow-lg hover:shadow-[#b537f2]/50 transition-all duration-300"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}