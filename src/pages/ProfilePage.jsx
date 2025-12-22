import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersAPI } from '../services/api';
import Navbar from '../components/Navbar';

export function ProfilePage({ onLogout, currentUser}) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const data = await usersAPI.getProfile();
        setUserData(data);
        setLoading(false);
      } catch (error) {
        console.error('Error loading profile:', error);
        setLoading(false);
      }
    };

    loadUserData();
  }, []);

  const handleLogout = async () => {
    await onLogout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} currentUser={currentUser}/>
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-pulse">👤</div>
            <p className="text-gray-400">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} />
        <div className="flex items-center justify-center h-[calc(100vh-4rem)]">
          <p className="text-gray-400">User data not found</p>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser}/>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#b537f2]/20 shadow-2xl">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#b537f2] to-[#00f0ff] flex items-center justify-center neon-glow-purple">
              <span className="text-4xl text-white font-bold">
                {userData.username ? getInitials(userData.username) : 'U'}
              </span>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="mb-2 text-white">{userData.username || 'User'}</h1>
              <p className="text-gray-400 mb-4">{userData.email}</p>
              
              {userData.createdAt && (
                <div className="flex items-center gap-2 text-gray-500 justify-center sm:justify-start">
                  <span className="text-xl">📅</span>
                  <span>Member since {formatDate(userData.createdAt)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-[#0a0a0f] rounded-2xl p-6 border border-[#ff10f0]/20 text-center">
              <div className="text-4xl mb-2">❤️</div>
              <p className="text-gray-400 mb-1">Favorite Games</p>
              <p className="text-2xl text-[#ff10f0] font-bold">{userData.favoritesCount || 0}</p>
            </div>

            <div className="bg-[#0a0a0f] rounded-2xl p-6 border border-[#00f0ff]/20 text-center">
              <div className="text-4xl mb-2">👤</div>
              <p className="text-gray-400 mb-1">Username</p>
              <p className="text-lg text-[#00f0ff] truncate">{userData.username || 'N/A'}</p>
            </div>

            <div className="bg-[#0a0a0f] rounded-2xl p-6 border border-[#b537f2]/20 text-center">
              <div className="text-4xl mb-2">✉️</div>
              <p className="text-gray-400 mb-1">Email</p>
              <p className="text-sm text-[#b537f2] truncate">{userData.email}</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-red-500/20 to-red-600/20 border border-red-500/50 rounded-2xl text-red-400 hover:from-red-500/30 hover:to-red-600/30 transition-all duration-300"
          >
            <span className="text-2xl">🚪</span>
            Logout from Account
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-center text-gray-500">
          <p>🕹️ Keep exploring and building your retro game collection!</p>
        </div>
      </div>
    </div>
  );
}