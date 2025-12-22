import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usersAPI } from '../services/api';
import Navbar from '../components/Navbar';

export function CommunityPage({ onLogout, currentUser }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const data = await usersAPI.getLeaderboard();
        setLeaderboard(data.leaderboard);
        setLoading(false);
      } catch (error) {
        console.error('Error loading leaderboard:', error);
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  const getInitials = (username) => {
    return username
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRankEmoji = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}`;
  };

  const getRankColor = (index) => {
    if (index === 0) return 'from-yellow-400 to-yellow-600';
    if (index === 1) return 'from-gray-300 to-gray-500';
    if (index === 2) return 'from-orange-400 to-orange-600';
    return 'from-[#b537f2] to-[#ff10f0]';
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="mb-4 bg-gradient-to-r from-[#b537f2] via-[#00f0ff] to-[#ff10f0] bg-clip-text text-transparent">
            🏆 Community Leaderboard
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Top users ranked by favorites and ratings. Discover the most active members
            of the Retro Game Archive community!
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 animate-pulse">👥</div>
            <p className="text-gray-400">Loading leaderboard...</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#1a1a2e] rounded-3xl border border-[#b537f2]/20 overflow-hidden">
              {leaderboard.map((user, index) => (
                <Link
                  key={user.uid}
                  to={`/user/${user.uid}`}
                  className="block border-b border-[#b537f2]/10 last:border-b-0 hover:bg-[#0a0a0f]/50 transition-all duration-300"
                >
                  <div className="p-6 flex items-center gap-4">
                    {/* Rank */}
                    <div className="flex-shrink-0">
                      <div
                        className={`w-12 h-12 rounded-full bg-gradient-to-br ${getRankColor(
                          index
                        )} flex items-center justify-center font-bold text-white text-xl`}
                      >
                        {index < 3 ? getRankEmoji(index) : index + 1}
                      </div>
                    </div>

                    {/* Avatar */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#b537f2] to-[#00f0ff] flex items-center justify-center">
                        <span className="text-xl text-white font-bold">
                          {getInitials(user.username)}
                        </span>
                      </div>
                    </div>

                    {/* User Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-semibold text-lg mb-1 truncate">
                        {user.username}
                      </h3>
                      <div className="flex gap-4 text-sm">
                        <span className="text-[#ff10f0]">
                          ❤️ {user.favoritesCount} favorites
                        </span>
                        <span className="text-[#00f0ff]">
                          ⭐ {user.ratingsCount} ratings
                        </span>
                      </div>
                    </div>

                    {/* Total Activity */}
                    <div className="flex-shrink-0 text-center">
                      <div className="text-2xl text-[#39ff14] font-bold">
                        {user.totalActivity}
                      </div>
                      <div className="text-gray-500 text-xs">Activity</div>
                    </div>

                    {/* Arrow */}
                    <div className="flex-shrink-0 text-gray-600">
                      <span className="text-xl">→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}