import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usersAPI, gamesAPI } from '../services/api';
import Navbar from '../components/Navbar';
import GameCard from '../components/GameCard';

export function PublicProfilePage({ onLogout, currentUser }) {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [favoriteGames, setFavoriteGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserProfile = async () => {
      try {
        // Get user data
        const userData = await usersAPI.getUserById(userId);
        setUser(userData);

        // Get user's favorites
        const favData = await usersAPI.getUserFavorites(userId);
        const favoriteIds = favData.gameIds || [];

        if (favoriteIds.length > 0) {
          // Fetch all games
          const allGames = await gamesAPI.getAll();
          // Filter to user's favorites
          const favGames = allGames.filter((game) => favoriteIds.includes(game.id));
          setFavoriteGames(favGames);
        }

        setLoading(false);
      } catch (error) {
        console.error('Error loading user profile:', error);
        setLoading(false);
      }
    };

    loadUserProfile();
  }, [userId]);

  const getInitials = (username) => {
    return username
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} currentUser={currentUser} />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-pulse">👤</div>
            <p className="text-gray-400">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} currentUser={currentUser} />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="text-6xl mb-4">❌</div>
            <p className="text-gray-400">User not found</p>
            <Link
              to="/community"
              className="mt-4 inline-block px-6 py-3 bg-[#b537f2] rounded-xl hover:bg-[#b537f2]/80 transition-all"
            >
              Back to Community
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isOwnProfile = currentUser?.uid === userId;

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Profile Header */}
        <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#b537f2]/20 shadow-2xl mb-8">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#b537f2] to-[#00f0ff] flex items-center justify-center neon-glow-purple">
              <span className="text-4xl text-white font-bold">
                {getInitials(user.username)}
              </span>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
                <h1 className="text-white">{user.username}</h1>
                {user.role === 'admin' && (
                  <span className="px-3 py-1 bg-[#ff10f0]/20 text-[#ff10f0] rounded-full text-sm border border-[#ff10f0]/30">
                    🛡️ Admin
                  </span>
                )}
                {isOwnProfile && (
                  <span className="px-3 py-1 bg-[#00f0ff]/20 text-[#00f0ff] rounded-full text-sm border border-[#00f0ff]/30">
                    You
                  </span>
                )}
              </div>

              {user.createdAt && (
                <div className="flex items-center gap-2 text-gray-500 justify-center sm:justify-start mb-4">
                  <span className="text-xl">📅</span>
                  <span>Member since {formatDate(user.createdAt)}</span>
                </div>
              )}

              {/* Stats */}
              <div className="flex gap-6 justify-center sm:justify-start">
                <div className="text-center">
                  <div className="text-2xl text-[#ff10f0] font-bold">
                    {user.favoritesCount}
                  </div>
                  <div className="text-gray-400 text-sm">Favorites</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-[#00f0ff] font-bold">
                    {user.ratingsCount}
                  </div>
                  <div className="text-gray-400 text-sm">Ratings</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-[#39ff14] font-bold">
                    {user.favoritesCount + user.ratingsCount}
                  </div>
                  <div className="text-gray-400 text-sm">Total Activity</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            {isOwnProfile && (
              <Link
                to="/profile"
                className="px-6 py-3 bg-[#b537f2] rounded-xl hover:bg-[#b537f2]/80 transition-all"
              >
                Edit Profile
              </Link>
            )}
          </div>
        </div>

        {/* Favorite Games */}
        <div>
          <h2 className="mb-6 flex items-center gap-3">
            <span className="text-3xl">❤️</span>
            <span className="bg-gradient-to-r from-[#ff10f0] to-[#b537f2] bg-clip-text text-transparent">
              {isOwnProfile ? 'Your' : `${user.username}'s`} Favorite Games
            </span>
          </h2>

          {favoriteGames.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteGames.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#1a1a2e] rounded-2xl border border-[#b537f2]/20">
              <div className="text-6xl mb-4">💔</div>
              <p className="text-gray-400">
                {isOwnProfile
                  ? "You haven't favorited any games yet"
                  : `${user.username} hasn't favorited any games yet`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}