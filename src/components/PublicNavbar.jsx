import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

function PublicNavbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#1a1a2e]/95 backdrop-blur-sm border-b border-[#b537f2]/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🎮</span>
            <span className="hidden sm:block text-[#b537f2] group-hover:text-[#00f0ff] transition-colors duration-300 font-orbitron">
              RETRO GAME ARCHIVE
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive('/')
                  ? 'bg-[#b537f2]/20 text-[#b537f2]'
                  : 'text-gray-300 hover:text-[#b537f2] hover:bg-[#b537f2]/10'
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`px-4 py-2 rounded-xl transition-all duration-300 ${
                isActive('/about')
                  ? 'bg-[#00f0ff]/20 text-[#00f0ff]'
                  : 'text-gray-300 hover:text-[#00f0ff] hover:bg-[#00f0ff]/10'
              }`}
            >
              About
            </Link>

            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl bg-[#1a1a2e] border border-[#00f0ff]/30 text-[#00f0ff] hover:bg-[#00f0ff]/10 hover:border-[#00f0ff] transition-all duration-300 cursor-pointer"
              >
                Login
              </motion.button>
            </Link>

            <Link to="/register">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#b537f2] to-[#ff10f0] hover:shadow-lg hover:shadow-[#b537f2]/50 transition-all duration-300 cursor-pointer"
              >
                Sign Up
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default PublicNavbar;