import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersAPI } from '../services/api';
import Navbar from '../components/Navbar';
import { Trash2, AlertTriangle } from 'lucide-react';

export function ProfilePage({ onLogout, currentUser }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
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

  const handleDeleteAccount = async () => {
    if (deleteConfirmation !== 'DELETE') {
      return;
    }

    setIsDeleting(true);
    try {
      // Delete account from backend
      await usersAPI.deleteAccount();
      
      // Clear localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
      
      // Call onLogout to update App.jsx state
      onLogout();
      
      // Redirect to home page with a small delay to ensure state updates
      setTimeout(() => {
        navigate('/', { replace: true });
        window.location.reload(); // Force reload to clear any cached state
      }, 100);
      
    } catch (error) {
      console.error('Error deleting account:', error);
      alert('Failed to delete account. Please try again.');
      setIsDeleting(false);
    }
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

  if (!userData) {
    return (
      <div className="min-h-screen bg-[#0a0a0f]">
        <Navbar onLogout={onLogout} currentUser={currentUser} />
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
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#b537f2]/20 shadow-2xl">
          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#b537f2] to-[#00f0ff] flex items-center justify-center neon-glow-purple">
              <span className="text-4xl text-white font-bold">
                {userData.username ? getInitials(userData.username) : '??'}
              </span>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center gap-3 justify-center sm:justify-start mb-2">
                <h1 className="text-white">{userData.username}</h1>
                {userData.role === 'admin' && (
                  <span className="px-3 py-1 bg-[#ff10f0]/20 text-[#ff10f0] rounded-full text-sm border border-[#ff10f0]/30">
                    🛡️ Admin
                  </span>
                )}
              </div>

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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-[#0a0a0f]/50 rounded-2xl p-6 border border-[#b537f2]/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">❤️</span>
                <h3 className="text-gray-300">Favorite Games</h3>
              </div>
              <p className="text-4xl font-bold text-[#b537f2]">
                {userData.favoritesCount || 0}
              </p>
            </div>

            <div className="bg-[#0a0a0f]/50 rounded-2xl p-6 border border-[#00f0ff]/10">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">🎮</span>
                <h3 className="text-gray-300">Account Type</h3>
              </div>
              <p className="text-2xl font-bold text-[#00f0ff] capitalize">
                {userData.role || 'User'}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <button
              onClick={handleLogout}
              className="w-full px-6 py-4 bg-gradient-to-r from-[#b537f2] to-[#00f0ff] rounded-2xl hover:opacity-90 transition-all text-white font-semibold neon-glow-purple"
            >
              Logout
            </button>

            {/* Delete Account Button */}
            <button
              onClick={() => setShowDeleteModal(true)}
              className="w-full px-6 py-4 bg-red-600/20 border border-red-500/30 rounded-2xl hover:bg-red-600/30 transition-all text-red-400 font-semibold flex items-center justify-center gap-2"
            >
              <Trash2 size={20} />
              Delete Account
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1a2e] rounded-3xl p-8 max-w-md w-full border border-red-500/30 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="text-red-500" size={32} />
              <h2 className="text-2xl font-bold text-white">Delete Account</h2>
            </div>

            <div className="space-y-4 mb-6">
              <p className="text-gray-300">
                This action is <span className="text-red-500 font-bold">permanent</span> and cannot be undone.
              </p>
              <p className="text-gray-400">
                All your data will be deleted including:
              </p>
              <ul className="list-disc list-inside text-gray-400 space-y-1 ml-4">
                <li>Profile information</li>
                <li>Favorite games</li>
                <li>Ratings and reviews</li>
                <li>Comments</li>
              </ul>

              <div className="mt-6">
                <label className="block text-gray-300 mb-2">
                  Type <span className="text-red-500 font-bold">DELETE</span> to confirm:
                </label>
                <input
                  type="text"
                  value={deleteConfirmation}
                  onChange={(e) => setDeleteConfirmation(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-white focus:outline-none focus:border-red-500"
                  placeholder="Type DELETE"
                  disabled={isDeleting}
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmation('');
                }}
                disabled={isDeleting}
                className="flex-1 px-6 py-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition-all text-white font-semibold disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmation !== 'DELETE' || isDeleting}
                className="flex-1 px-6 py-3 bg-red-600 rounded-xl hover:bg-red-700 transition-all text-white font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? 'Deleting...' : 'Delete Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}