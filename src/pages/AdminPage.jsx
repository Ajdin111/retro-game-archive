import { useState, useEffect } from 'react';
import { gamesAPI, usersAPI } from '../services/api';
import Navbar from '../components/Navbar';

export function AdminPage({ onLogout, currentUser }) {
  const [activeTab, setActiveTab] = useState('games'); // 'games' or 'users'
  const [games, setGames] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingGame, setEditingGame] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    year: '',
    genre: '',
    description: '',
    imageUrl: ''
  });

  // Check if user is admin
  useEffect(() => {
    if (currentUser?.role !== 'admin') {
      window.location.href = '/games';
    }
  }, [currentUser]);

  // Load data
  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'games') {
        const data = await gamesAPI.getAll();
        setGames(data);
      } else {
        const data = await usersAPI.getAllUsers();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGame = () => {
    setEditingGame(null);
    setFormData({
      title: '',
      year: '',
      genre: '',
      description: '',
      imageUrl: ''
    });
    setShowAddModal(true);
  };

  const handleEditGame = (game) => {
    setEditingGame(game);
    setFormData({
      title: game.title,
      year: game.year,
      genre: game.genre,
      description: game.description,
      imageUrl: game.imageUrl
    });
    setShowAddModal(true);
  };

  const handleSubmitGame = async (e) => {
    e.preventDefault();

    try {
      if (editingGame) {
        // Update existing game
        await gamesAPI.update(editingGame.id, formData);
        alert('Game updated successfully!');
      } else {
        // Add new game
        await gamesAPI.create(formData);
        alert('Game added successfully!');
      }
      setShowAddModal(false);
      loadData();
    } catch (error) {
      console.error('Error saving game:', error);
      alert(error.response?.data?.error || 'Failed to save game');
    }
  };

  const handleDeleteGame = async (gameId, gameTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${gameTitle}"?`)) {
      return;
    }

    try {
      await gamesAPI.delete(gameId);
      alert('Game deleted successfully!');
      loadData();
    } catch (error) {
      console.error('Error deleting game:', error);
      alert('Failed to delete game');
    }
  };

  const handleMakeAdmin = async (userId, username) => {
    if (!window.confirm(`Make "${username}" an admin?`)) {
      return;
    }

    try {
      await usersAPI.makeAdmin(userId);
      alert(`${username} is now an admin!`);
      loadData();
    } catch (error) {
      console.error('Error making admin:', error);
      alert('Failed to update user role');
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4 bg-gradient-to-r from-[#ff10f0] to-[#b537f2] bg-clip-text text-transparent flex items-center gap-3">
            <span>🛡️</span>
            Admin Panel
          </h1>
          <p className="text-gray-400">
            Manage games and users for Retro Game Archive
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('games')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'games'
                ? 'bg-gradient-to-r from-[#b537f2] to-[#ff10f0] text-white'
                : 'bg-[#1a1a2e] text-gray-400 hover:text-white'
            }`}
          >
            🎮 Manage Games
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'users'
                ? 'bg-gradient-to-r from-[#b537f2] to-[#ff10f0] text-white'
                : 'bg-[#1a1a2e] text-gray-400 hover:text-white'
            }`}
          >
            👥 Manage Users
          </button>
        </div>

        {/* Games Tab */}
        {activeTab === 'games' && (
          <div>
            {/* Add Game Button */}
            <div className="mb-6">
              <button
                onClick={handleAddGame}
                className="px-6 py-3 bg-gradient-to-r from-[#39ff14] to-[#00f0ff] rounded-xl text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#39ff14]/50 transition-all duration-300"
              >
                ➕ Add New Game
              </button>
            </div>

            {/* Games List */}
            {loading ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4 animate-pulse">🎮</div>
                <p className="text-gray-400">Loading games...</p>
              </div>
            ) : (
              <div className="bg-[#1a1a2e] rounded-2xl border border-[#b537f2]/20 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#0a0a0f]">
                      <tr>
                        <th className="px-6 py-4 text-left text-[#b537f2]">Title</th>
                        <th className="px-6 py-4 text-left text-[#00f0ff]">Year</th>
                        <th className="px-6 py-4 text-left text-[#ff10f0]">Genre</th>
                        <th className="px-6 py-4 text-left text-[#39ff14]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {games.map((game) => (
                        <tr key={game.id} className="border-t border-[#b537f2]/10 hover:bg-[#0a0a0f]/50">
                          <td className="px-6 py-4 text-white">{game.title}</td>
                          <td className="px-6 py-4 text-gray-400">{game.year}</td>
                          <td className="px-6 py-4 text-gray-400">{game.genre}</td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleEditGame(game)}
                                className="px-3 py-1 bg-[#00f0ff]/20 text-[#00f0ff] rounded-lg hover:bg-[#00f0ff]/30 transition-all"
                              >
                                ✏️ Edit
                              </button>
                              <button
                                onClick={() => handleDeleteGame(game.id, game.title)}
                                className="px-3 py-1 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
                              >
                                🗑️ Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div>
            {loading ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4 animate-pulse">👥</div>
                <p className="text-gray-400">Loading users...</p>
              </div>
            ) : (
              <div className="bg-[#1a1a2e] rounded-2xl border border-[#b537f2]/20 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#0a0a0f]">
                      <tr>
                        <th className="px-6 py-4 text-left text-[#b537f2]">Username</th>
                        <th className="px-6 py-4 text-left text-[#00f0ff]">Email</th>
                        <th className="px-6 py-4 text-left text-[#ff10f0]">Role</th>
                        <th className="px-6 py-4 text-left text-[#39ff14]">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.uid} className="border-t border-[#b537f2]/10 hover:bg-[#0a0a0f]/50">
                          <td className="px-6 py-4 text-white">{user.username}</td>
                          <td className="px-6 py-4 text-gray-400">{user.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              user.role === 'admin' 
                                ? 'bg-[#ff10f0]/20 text-[#ff10f0]' 
                                : 'bg-gray-700 text-gray-300'
                            }`}>
                              {user.role === 'admin' ? '🛡️ Admin' : '👤 User'}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {user.role !== 'admin' && (
                              <button
                                onClick={() => handleMakeAdmin(user.uid, user.username)}
                                className="px-3 py-1 bg-[#ff10f0]/20 text-[#ff10f0] rounded-lg hover:bg-[#ff10f0]/30 transition-all"
                              >
                                ⬆️ Make Admin
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Add/Edit Game Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a2e] rounded-3xl p-8 max-w-2xl w-full border border-[#b537f2]/20 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-[#b537f2] mb-6">
                {editingGame ? '✏️ Edit Game' : '➕ Add New Game'}
              </h2>

              <form onSubmit={handleSubmitGame} className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2">Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#b537f2]/30 rounded-xl text-white focus:outline-none focus:border-[#b537f2] focus:ring-2 focus:ring-[#b537f2]/20"
                    placeholder="Game title"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Year *</label>
                  <input
                    type="number"
                    required
                    min="1970"
                    max="2025"
                    value={formData.year}
                    onChange={(e) => setFormData({...formData, year: e.target.value})}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#00f0ff]/30 rounded-xl text-white focus:outline-none focus:border-[#00f0ff] focus:ring-2 focus:ring-[#00f0ff]/20"
                    placeholder="1985"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Genre *</label>
                  <select
                    required
                    value={formData.genre}
                    onChange={(e) => setFormData({...formData, genre: e.target.value})}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#ff10f0]/30 rounded-xl text-white focus:outline-none focus:border-[#ff10f0] focus:ring-2 focus:ring-[#ff10f0]/20"
                  >
                    <option value="">Select genre</option>
                    <option value="Action">Action</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Arcade">Arcade</option>
                    <option value="Fighting">Fighting</option>
                    <option value="Platform">Platform</option>
                    <option value="Puzzle">Puzzle</option>
                    <option value="Racing">Racing</option>
                    <option value="RPG">RPG</option>
                    <option value="Shooter">Shooter</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Description *</label>
                  <textarea
                    required
                    rows="4"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#39ff14]/30 rounded-xl text-white focus:outline-none focus:border-[#39ff14] focus:ring-2 focus:ring-[#39ff14]/20"
                    placeholder="Game description..."
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Image URL *</label>
                  <input
                    type="url"
                    required
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#b537f2]/30 rounded-xl text-white focus:outline-none focus:border-[#b537f2] focus:ring-2 focus:ring-[#b537f2]/20"
                    placeholder="https://..."
                  />
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-[#39ff14] to-[#00f0ff] rounded-xl text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#39ff14]/50 transition-all"
                  >
                    {editingGame ? '💾 Update Game' : '➕ Add Game'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-gray-400 hover:text-white transition-all"
                  >
                    ❌ Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}