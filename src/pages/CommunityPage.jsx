import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usersAPI } from '../services/api';
import Navbar from '../components/Navbar';

export function CommunityPage({ onLogout, currentUser }) {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await usersAPI.getLeaderboard();
        
        
        let users = [];
        if (Array.isArray(data)) {
          users = data;
        } else if (data && Array.isArray(data.leaderboard)) {
          users = data.leaderboard;
        } else {
          users = [];
        }

        
        const safeUsers = users.map(user => {
          const fav = Number(user.favoritesCount) || 0;
          const rat = Number(user.ratingsCount) || 0;
          const total = fav + rat;
          
          return {
            ...user,
            favoritesCount: fav,
            ratingsCount: rat,
            totalActivity: total
          };
        });

        setLeaderboard(safeUsers);
      } catch (error) {
        setError(error.message || 'Failed to load leaderboard');
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  const getInitials = (username) => {
    if (!username) return '??';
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
    return `#${index + 1}`;
  };

  const getRankColor = (index) => {
    if (index === 0) return 'from-yellow-400 to-yellow-600';
    if (index === 1) return 'from-gray-300 to-gray-500';
    if (index === 2) return 'from-orange-400 to-orange-600';
    return 'from-[#b537f2] to-[#ff10f0]';
  };

  
  const safeNumber = (value) => {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#b537f2] via-[#00f0ff] to-[#ff10f0] bg-clip-text text-transparent">
            🏆 Community Leaderboard
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Top users ranked by favorites and ratings. Discover the most active members
            of the Retro Game Archive community!
          </p>
        </div>

        
        {loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 animate-pulse">👥</div>
            <p className="text-gray-400">Loading leaderboard...</p>
          </div>
        )}

        
        {error && !loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">❌</div>
            <p className="text-red-400 mb-4">Error: {error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-[#b537f2] rounded-xl hover:bg-[#b537f2]/80 transition-all"
            >
              Try Again
            </button>
          </div>
        )}

        
        {!loading && !error && leaderboard.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏜️</div>
            <p className="text-gray-400 text-lg">No users found yet.</p>
            <p className="text-gray-500 mt-2">Be the first to add favorites and ratings!</p>
          </div>
        )}

        
        {!loading && !error && leaderboard.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leaderboard.map((user, index) => {
              
              const favCount = safeNumber(user.favoritesCount);
              const ratCount = safeNumber(user.ratingsCount);
              const totalAct = safeNumber(user.totalActivity);

              return (
                <Link
                  key={user.uid}
                  to={`/user/${user.uid}`}
                  className="bg-[#1a1a2e] rounded-2xl p-6 border border-[#b537f2]/20 hover:border-[#b537f2]/50 transition-all duration-300 transform hover:scale-105"
                >
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className={`text-3xl font-bold bg-gradient-to-r ${getRankColor(index)} bg-clip-text text-transparent`}>
                      {getRankEmoji(index)}
                    </div>
                    {user.role === 'superadmin' && (
                      <span className="px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs border border-yellow-500/30">
                        👑 Superadmin
                      </span>
                    )}
                    {user.role === 'admin' && user.role !== 'superadmin' && (
                      <span className="px-2 py-1 bg-[#ff10f0]/20 text-[#ff10f0] rounded-full text-xs border border-[#ff10f0]/30">
                        🛡️ Admin
                      </span>
                    )}
                  </div>

                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#b537f2] to-[#00f0ff] flex items-center justify-center">
                      <span className="text-2xl text-white font-bold">
                        {getInitials(user.username)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{user.username}</h3>
                      <p className="text-gray-400 text-sm">
                        {totalAct} {totalAct === 1 ? 'activity' : 'activities'}
                      </p>
                    </div>
                  </div>

                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#0a0a0f]/50 rounded-xl p-3 text-center">
                      <div className="text-2xl mb-1">❤️</div>
                      <div className="text-[#ff10f0] font-bold text-lg">{favCount}</div>
                      <div className="text-gray-500 text-xs">Favorites</div>
                    </div>
                    <div className="bg-[#0a0a0f]/50 rounded-xl p-3 text-center">
                      <div className="text-2xl mb-1">⭐</div>
                      <div className="text-[#00f0ff] font-bold text-lg">{ratCount}</div>
                      <div className="text-gray-500 text-xs">Ratings</div>
                    </div>
                  </div>

                  
                  <div className="mt-4 text-center">
                    <span className="text-[#b537f2] text-sm hover:text-[#00f0ff] transition-colors">
                      View Profile →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        
        {!loading && !error && leaderboard.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-gray-500">
              Showing top {leaderboard.length} {leaderboard.length === 1 ? 'user' : 'users'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}