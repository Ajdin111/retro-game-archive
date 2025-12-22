import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import  PublicNavbar  from '../components/PublicNavbar';
import { authAPI } from '../services/api';

export function LoginPage({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      const data = await authAPI.login(email, password);
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      
      onLogin();
      navigate('/games');
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.error || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <PublicNavbar />
      
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 relative overflow-hidden">
        {/* Static Background */}
        <div className="absolute inset-0 retro-grid opacity-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-full max-w-md"
        >
          <div className="bg-[#1a1a2e] rounded-3xl p-8 shadow-2xl border border-[#b537f2]/20">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center gap-3">
                <Lock className="w-10 h-10 text-[#b537f2]" />
                <span className="text-[#b537f2] neon-text-purple">ENTER ARCHIVE</span>
              </div>
            </div>

            <h2 className="text-center mb-8 text-[#00f0ff] neon-text-cyan">Welcome Back</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-3 text-red-400 text-center">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block mb-2 text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#b537f2]/30 rounded-xl text-white 
                           focus:outline-none focus:border-[#b537f2] focus:ring-2 focus:ring-[#b537f2]/20 
                           transition-all duration-300 disabled:opacity-50"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="block mb-2 text-gray-300">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#b537f2]/30 rounded-xl text-white 
                           focus:outline-none focus:border-[#b537f2] focus:ring-2 focus:ring-[#b537f2]/20 
                           transition-all duration-300 disabled:opacity-50"
                  placeholder="••••••••"
                />
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.02 }}
                whileTap={{ scale: loading ? 1 : 0.98 }}
                className="w-full py-3 bg-gradient-to-r from-[#b537f2] to-[#ff10f0] rounded-xl
                         hover:shadow-lg hover:shadow-[#b537f2]/50 transition-all duration-300
                         transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? 'Logging in...' : 'Enter Archive'}
              </motion.button>
            </form>

            <p className="mt-6 text-center text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="text-[#00f0ff] hover:text-[#b537f2] transition-colors duration-300">
                Register here
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}