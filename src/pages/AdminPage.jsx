import { useState, useEffect } from 'react';
import { gamesAPI, usersAPI } from '../services/api';
import Navbar from '../components/Navbar';
import { Crown, ShieldCheck, User, ArrowUp, ArrowDown } from 'lucide-react';

export function AdminPage({ onLogout, currentUser }) {
  const [activeTab, setActiveTab] = useState('games');
  const [games, setGames] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingGame, setEditingGame] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    year: '',
    genre: '',
    description: '',
    imageUrl: ''
  });

  const isSuperAdmin = currentUser?.role === 'superadmin';
  const isAdmin = currentUser?.role === 'admin' || currentUser?.role === 'superadmin';
  useEffect(() => {
    if (!isAdmin) {
      window.location.href = '/games';
    }
  }, [currentUser, isAdmin]);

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
        console.log('Users loaded:', data); // Debug
        console.log('Is superadmin?', isSuperAdmin); // Debug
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
        await gamesAPI.update(editingGame.id, formData);
        alert('Game updated successfully!');
      } else {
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

  const handlePromoteAdmin = async (userId, username) => {
    if (!window.confirm(`Promote "${username}" to admin?`)) {
      return;
    }

    try {
      await usersAPI.promoteAdmin(userId);
      alert(`${username} has been promoted to admin!`);
      loadData();
    } catch (error) {
      console.error('Error promoting admin:', error);
      alert(error.response?.data?.error || 'Failed to promote user');
    }
  };

  const handleDemoteAdmin = async (userId, username) => {
    if (!window.confirm(`Demote "${username}" from admin to user?`)) {
      return;
    }

    try {
      await usersAPI.demoteAdmin(userId);
      alert(`${username} has been demoted to user!`);
      loadData();
    } catch (error) {
      console.error('Error demoting admin:', error);
      alert(error.response?.data?.error || 'Failed to demote admin');
    }
  };

  const getRoleIcon = (role) => {
    if (role === 'superadmin') return <Crown className="w-5 h-5 text-yellow-400" />;
    if (role === 'admin') return <ShieldCheck className="w-5 h-5 text-[#ff10f0]" />;
    return <User className="w-5 h-5 text-gray-400" />;
  };

  const getRoleBadge = (role) => {
    if (role === 'superadmin') {
      return (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
          <Crown className="w-4 h-4" />
          Superadmin
        </span>
      );
    }
    if (role === 'admin') {
      return (
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-[#ff10f0]/20 text-[#ff10f0] border border-[#ff10f0]/30">
          <ShieldCheck className="w-4 h-4" />
          Admin
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm bg-gray-700 text-gray-300">
        <User className="w-4 h-4" />
        User
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Navbar onLogout={onLogout} currentUser={currentUser} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            {isSuperAdmin ? (
              <>
                <Crown className="text-yellow-400" size={40} />
                <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                  Superadmin Panel
                </h1>
              </>
            ) : (
              <>
                <ShieldCheck className="text-[#ff10f0]" size={40} />
                <h1 className="text-4xl font-bold bg-gradient-to-r from-[#ff10f0] to-[#b537f2] bg-clip-text text-transparent">
                  Admin Panel
                </h1>
              </>
            )}
          </div>
          <p className="text-gray-400 text-lg">
            {isSuperAdmin 
              ? '👑 Full control: Manage games, users, and admin roles' 
              : '🛡️ Manage games and users for Retro Game Archive'}
          </p>
        </div>

        
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('games')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'games'
                ? 'bg-gradient-to-r from-[#b537f2] to-[#ff10f0] text-white shadow-lg'
                : 'bg-[#1a1a2e] text-gray-400 hover:text-white hover:bg-[#252538]'
            }`}
          >
            🎮 Manage Games
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === 'users'
                ? 'bg-gradient-to-r from-[#b537f2] to-[#ff10f0] text-white shadow-lg'
                : 'bg-[#1a1a2e] text-gray-400 hover:text-white hover:bg-[#252538]'
            }`}
          >
            👥 Manage Users
          </button>
        </div>

        
        {activeTab === 'games' && (
          <div>
            <div className="mb-6">
              <button
                onClick={handleAddGame}
                className="px-6 py-3 bg-gradient-to-r from-[#39ff14] to-[#00f0ff] rounded-xl text-[#0a0a0f] font-semibold hover:shadow-lg hover:shadow-[#39ff14]/50 transition-all duration-300"
              >
                ➕ Add New Game
              </button>
            </div>

            {loading ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4 animate-pulse">🎮</div>
                <p className="text-gray-400">Loading games...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {games.map((game) => (
                  <div
                    key={game.id}
                    className="bg-[#1a1a2e] rounded-2xl overflow-hidden border border-[#b537f2]/20 hover:border-[#b537f2]/50 transition-all duration-300"
                  >
                    <img
                      src={game.imageUrl}
                      alt={game.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                        <span>📅 {game.year}</span>
                        <span>🎯 {game.genre}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditGame(game)}
                          className="flex-1 px-4 py-2 bg-[#00f0ff]/20 text-[#00f0ff] rounded-lg hover:bg-[#00f0ff]/30 transition-all"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => handleDeleteGame(game.id, game.title)}
                          className="flex-1 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-all"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        
        {activeTab === 'users' && (
          <div>
            
            {isSuperAdmin && (
              <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl">
                <div className="flex items-center gap-3">
                  <Crown className="text-yellow-400" size={24} />
                  <div>
                    <p className="text-yellow-400 font-semibold">Superadmin Powers Active</p>
                    <p className="text-gray-400 text-sm">You can promote users to admin or demote admins to users. Superadmins are protected from modifications.</p>
                  </div>
                </div>
              </div>
            )}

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
                        <th className="px-6 py-4 text-left text-[#b537f2] font-semibold">Username</th>
                        <th className="px-6 py-4 text-left text-[#00f0ff] font-semibold">Email</th>
                        <th className="px-6 py-4 text-left text-[#ff10f0] font-semibold">Role</th>
                        <th className="px-6 py-4 text-left text-[#39ff14] font-semibold">
                          {isSuperAdmin ? 'Actions' : 'Status'}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr
                          key={user.uid}
                          className="border-t border-[#b537f2]/10 hover:bg-[#0a0a0f]/50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              {getRoleIcon(user.role)}
                              <span className="text-white font-medium">{user.username}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-400">{user.email}</td>
                          <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                          <td className="px-6 py-4">
                            {isSuperAdmin ? (
                              <>
                                {user.role === 'superadmin' ? (
                                  <span className="text-gray-500 text-sm flex items-center gap-2">
                                    🔒 Protected
                                  </span>
                                ) : user.role === 'admin' ? (
                                  <button
                                    onClick={() => handleDemoteAdmin(user.uid, user.username)}
                                    className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-lg hover:bg-orange-500/30 transition-all inline-flex items-center gap-2 font-medium"
                                  >
                                    <ArrowDown className="w-4 h-4" />
                                    Demote to User
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => handlePromoteAdmin(user.uid, user.username)}
                                    className="px-4 py-2 bg-[#ff10f0]/20 text-[#ff10f0] rounded-lg hover:bg-[#ff10f0]/30 transition-all inline-flex items-center gap-2 font-medium"
                                  >
                                    <ArrowUp className="w-4 h-4" />
                                    Promote to Admin
                                  </button>
                                )}
                              </>
                            ) : (
                              <span className="text-gray-400 text-sm">View Only</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                
                <div className="px-6 py-4 bg-[#0a0a0f]/50 border-t border-[#b537f2]/10">
                  <p className="text-gray-400 text-sm">
                    Total Users: <span className="text-[#b537f2] font-semibold">{users.length}</span>
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        
        {showAddModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-[#1a1a2e] rounded-3xl p-8 max-w-2xl w-full border border-[#b537f2]/20 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-[#b537f2] mb-6">
                {editingGame ? '✏️ Edit Game' : '➕ Add New Game'}
              </h2>

              <form onSubmit={handleSubmitGame} className="space-y-4">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#b537f2] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Year</label>
                  <input
                    type="number"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#b537f2] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Genre</label>
                  <input
                    type="text"
                    value={formData.genre}
                    onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#b537f2] transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows="4"
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#b537f2] transition-colors resize-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Image URL</label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0a0a0f] border border-gray-700 rounded-xl text-white focus:outline-none focus:border-[#b537f2] transition-colors"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 px-6 py-3 bg-gray-700 rounded-xl hover:bg-gray-600 transition-all text-white font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#b537f2] to-[#ff10f0] rounded-xl hover:opacity-90 transition-all text-white font-semibold"
                  >
                    {editingGame ? 'Update Game' : 'Add Game'}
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