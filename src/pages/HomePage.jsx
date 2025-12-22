import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import { uploadGames } from '../config/uploadGames';

// Add this button temporarily in the hero section:


function HomePage() {
  return (
    
    <div className="min-h-screen bg-[#0a0a0f]">
      <PublicNavbar />
      
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Static Background - No Animation */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 retro-grid opacity-20" />
          
          {/* Static purple orb (top-left) */}
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#b537f2] rounded-full blur-[150px] opacity-20" />
          
          {/* Static cyan orb (bottom-right) */}
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#00f0ff] rounded-full blur-[150px] opacity-20" />

          {/* Static pink pixels scattered around */}
          <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-70" />
          <div className="absolute top-[25%] right-[15%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-50" />
          <div className="absolute top-[40%] left-[30%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-60" />
          <div className="absolute top-[60%] right-[25%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-80" />
          <div className="absolute top-[75%] left-[40%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-40" />
          <div className="absolute top-[20%] right-[40%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-70" />
          <div className="absolute bottom-[30%] left-[15%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-50" />
          <div className="absolute bottom-[15%] right-[35%] w-2 h-2 bg-[#ff10f0] rounded-sm opacity-60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-[#b537f2] rounded-2xl mx-auto mb-6 neon-glow-purple flex items-center justify-center">
              <span className="text-4xl">🎮</span>
            </div>
          </div>

          <h1 className="mb-6 bg-gradient-to-r from-[#b537f2] via-[#00f0ff] to-[#ff10f0] bg-clip-text text-transparent">
            🕹️ RETRO GAME ARCHIVE
          </h1>

          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Journey through gaming history. Discover, explore, and preserve the legendary titles 
            that defined generations. Your personal collection of classic retro games awaits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/about">
              <button className="group px-8 py-4 bg-gradient-to-r from-[#b537f2] to-[#ff10f0] rounded-2xl hover:shadow-2xl hover:shadow-[#b537f2]/50 transition-all duration-300 flex items-center gap-3 min-w-[200px] justify-cente cursor-pointer">
                <span>Explore Games</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </Link>

            <Link to="/register">
              <button className="px-8 py-4 bg-[#1a1a2e] border-2 border-[#00f0ff] rounded-2xl text-[#00f0ff] hover:bg-[#00f0ff]/10 hover:shadow-xl hover:shadow-[#00f0ff]/30 transition-all duration-300 min-w-[200px] cursor-pointer">
                Sign Up Free
              </button>
            </Link>
          </div>

          <p className="mt-6 text-gray-500">
            Already have an account?{' '}
            <Link to="/login" className="text-[#00f0ff] hover:text-[#b537f2] transition-colors">
              Login here
            </Link>
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-16 bg-gradient-to-r from-[#00f0ff] to-[#b537f2] bg-clip-text text-transparent">
            Why Retro Game Archive?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#b537f2]/20 hover:border-[#b537f2]/60 hover:shadow-xl hover:shadow-[#b537f2]/20 transition-all duration-300">
              <div className="text-4xl mb-4">🎮</div>
              <h3 className="mb-3 text-[#b537f2]">Browse Classic Games</h3>
              <p className="text-gray-400">
                Explore our curated collection of legendary retro games from the golden era 
                of gaming. From arcade classics to console gems.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#ff10f0]/20 hover:border-[#ff10f0]/60 hover:shadow-xl hover:shadow-[#ff10f0]/20 transition-all duration-300">
              <div className="text-4xl mb-4">❤️</div>
              <h3 className="mb-3 text-[#ff10f0]">Save Your Favorites</h3>
              <p className="text-gray-400">
                Create your personal collection by favoriting the games you love. 
                Build your ultimate retro gaming library.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#00f0ff]/20 hover:border-[#00f0ff]/60 hover:shadow-xl hover:shadow-[#00f0ff]/20 transition-all duration-300">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="mb-3 text-[#00f0ff]">Discover History</h3>
              <p className="text-gray-400">
                Learn about gaming history through detailed information about each title, 
                release dates, and genres that shaped the industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-[#b537f2]/20 to-[#00f0ff]/20 rounded-3xl p-12 border border-[#b537f2]/30 backdrop-blur-sm">
            <div className="text-5xl mb-6">⚡</div>
            <h2 className="mb-6 text-white">Ready to Start Your Journey?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of retro gaming enthusiasts preserving and celebrating 
              the classics that made gaming what it is today.
            </p>
            <Link to="/about">
              <button className="px-10 py-4 bg-gradient-to-r from-[#39ff14] to-[#00f0ff] rounded-2xl text-[#0a0a0f] hover:shadow-2xl hover:shadow-[#39ff14]/50 transition-all duration-300 font-semibold cursor-pointer">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-[#b537f2]/20 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎮</span>
              <span className="text-gray-400">© 2025 Retro Game Archive</span>
            </div>
            
            <div className="flex gap-6 text-gray-400">
              <Link to="/about" className="hover:text-[#b537f2] transition-colors">
                About
              </Link>
              <Link to="/login" className="hover:text-[#00f0ff] transition-colors">
                Login
              </Link>
              <Link to="/register" className="hover:text-[#ff10f0] transition-colors">
                Register
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;