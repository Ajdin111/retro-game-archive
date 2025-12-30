import { Link, useLocation } from 'react-router-dom';
import { Gamepad2, Heart, User, LogOut, Shield, Users, Crown } from 'lucide-react';

function Navbar({ onLogout, currentUser }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  const isAdminOrSuperAdmin = currentUser?.role === 'admin' || currentUser?.role === 'superadmin';
  const isSuperAdmin = currentUser?.role === 'superadmin';

  return (
    <nav className="bg-[#1a1a2e]/95 backdrop-blur-sm border-b border-[#b537f2]/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <Link to="/games" className="flex items-center gap-2 group">
            <span className="text-2xl">🎮</span>
            <span className="hidden sm:block text-[#b537f2] group-hover:text-[#00f0ff] transition-colors duration-300 font-orbitron">
              RETRO GAME ARCHIVE
            </span>
          </Link>

          
          <div className="flex items-center gap-6">
            <Link
              to="/games"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive('/games')
                  ? 'bg-[#b537f2]/20 text-[#b537f2] neon-glow-purple'
                  : 'text-gray-300 hover:text-[#b537f2] hover:bg-[#b537f2]/10'
              }`}
            >
              <span className="text-xl">🎮</span>
              <span className="hidden sm:inline">Games</span>
            </Link>

            <Link
              to="/community"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive('/community')
                  ? 'bg-[#00f0ff]/20 text-[#00f0ff] neon-glow-cyan'
                  : 'text-gray-300 hover:text-[#00f0ff] hover:bg-[#00f0ff]/10'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Community</span>
            </Link>

            <Link
              to="/favorites"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive('/favorites')
                  ? 'bg-[#ff10f0]/20 text-[#ff10f0] neon-glow-pink'
                  : 'text-gray-300 hover:text-[#ff10f0] hover:bg-[#ff10f0]/10'
              }`}
            >
              <span className="text-xl">❤️</span>
              <span className="hidden sm:inline">Favorites</span>
            </Link>

            <Link
              to="/profile"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive('/profile')
                  ? 'bg-[#00f0ff]/20 text-[#00f0ff] neon-glow-cyan'
                  : 'text-gray-300 hover:text-[#00f0ff] hover:bg-[#00f0ff]/10'
              }`}
            >
              <span className="text-xl">👤</span>
              <span className="hidden sm:inline">Profile</span>
            </Link>

            
            {isAdminOrSuperAdmin && (
              <Link
                to="/admin"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  isActive('/admin')
                    ? 'bg-[#ff10f0]/20 text-[#ff10f0] neon-glow-pink'
                    : 'text-gray-300 hover:text-[#ff10f0] hover:bg-[#ff10f0]/10'
                }`}
              >
                {isSuperAdmin ? (
                  <Crown className="w-4 h-4" />
                ) : (
                  <Shield className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">
                  {isSuperAdmin ? 'Superadmin' : 'Admin'}
                </span>
              </Link>
            )}

            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all duration-300"
            >
              <span className="text-xl">🚪</span>
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;