import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PublicNavbar from '../components/PublicNavbar';

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <PublicNavbar />
      
      <div className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 retro-grid opacity-10" />
        
        {/* Header Section */}
        <section className="relative py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-6xl mb-6">🎮</div>
              <h1 className="mb-6 bg-gradient-to-r from-[#b537f2] to-[#00f0ff] bg-clip-text text-transparent">
                What is Retro Game Archive?
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                A digital museum dedicated to preserving and celebrating the legendary video games 
                that shaped the gaming industry. Explore history, one pixel at a time.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Content Sections */}
        <section className="relative py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-20">
            
            {/* Purpose Section */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">✨</span>
                  <h2 className="text-[#ff10f0]">Our Purpose</h2>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  The Retro Game Archive exists to document, preserve, and celebrate the games 
                  that pioneered the gaming industry. From the early arcade cabinets to classic 
                  home consoles, we're keeping gaming history alive.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  Every title in our collection represents a milestone in interactive entertainment, 
                  telling stories of innovation, creativity, and the passion of developers who 
                  pushed the boundaries of what was possible.
                </p>
              </div>
              <div className="bg-[#1a1a2e] rounded-3xl p-8 border border-[#ff10f0]/20">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl text-[#b537f2] mb-2 font-bold">100+</div>
                    <div className="text-gray-400">Classic Games</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-[#00f0ff] mb-2 font-bold">40+</div>
                    <div className="text-gray-400">Years of History</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-[#ff10f0] mb-2 font-bold">10+</div>
                    <div className="text-gray-400">Genres</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl text-[#39ff14] mb-2 font-bold">∞</div>
                    <div className="text-gray-400">Nostalgia</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Why Retro Games Matter */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
            >
              <div className="order-2 md:order-1 bg-[#1a1a2e] rounded-3xl p-8 border border-[#00f0ff]/20">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">🕐</span>
                    <div>
                      <h3 className="mb-2 text-[#b537f2]">Historical Significance</h3>
                      <p className="text-gray-400">
                        These games established genres, gameplay mechanics, and design principles 
                        still used today.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">❤️</span>
                    <div>
                      <h3 className="mb-2 text-[#ff10f0]">Cultural Impact</h3>
                      <p className="text-gray-400">
                        Retro games shaped pop culture, bringing communities together and creating 
                        lasting memories.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">👥</span>
                    <div>
                      <h3 className="mb-2 text-[#00f0ff]">Generational Bridge</h3>
                      <p className="text-gray-400">
                        They connect generations of gamers, allowing new players to experience 
                        gaming's roots.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="order-1 md:order-2">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">🕐</span>
                  <h2 className="text-[#00f0ff]">Why Retro Games Matter</h2>
                </div>
                <p className="text-gray-300 leading-relaxed mb-4">
                  Retro games aren't just nostalgia—they're the foundation of modern gaming. 
                  Every AAA title today owes something to these pioneers.
                </p>
                <p className="text-gray-400 leading-relaxed">
                  By preserving and studying these classics, we gain insight into game design 
                  evolution, understand what makes games timeless, and ensure future generations 
                  can experience the magic that started it all.
                </p>
              </div>
            </motion.div>

            {/* How It Works */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🎮</div>
                <h2 className="mb-4 text-[#b537f2]">How the Platform Works</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  Simple, intuitive, and designed for both casual browsers and dedicated collectors
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#1a1a2e] rounded-2xl p-6 border border-[#b537f2]/20 hover:border-[#b537f2]/60 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#b537f2]/20 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl text-[#b537f2] font-bold">1</span>
                  </div>
                  <h3 className="mb-2 text-white">Browse & Discover</h3>
                  <p className="text-gray-400">
                    Explore our curated collection of classic games from various eras and genres
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#1a1a2e] rounded-2xl p-6 border border-[#ff10f0]/20 hover:border-[#ff10f0]/60 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#ff10f0]/20 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl text-[#ff10f0] font-bold">2</span>
                  </div>
                  <h3 className="mb-2 text-white">Save Favorites</h3>
                  <p className="text-gray-400">
                    Build your personal collection by marking games you love with a simple heart click
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-[#1a1a2e] rounded-2xl p-6 border border-[#00f0ff]/20 hover:border-[#00f0ff]/60 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-[#00f0ff]/20 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl text-[#00f0ff] font-bold">3</span>
                  </div>
                  <h3 className="mb-2 text-white">Learn & Share</h3>
                  <p className="text-gray-400">
                    Read detailed information about each game and share your collection with friends
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#1a1a2e] to-[#252541] rounded-3xl p-12 border-2 border-[#b537f2]/30 text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 retro-grid opacity-10" />
              
              <div className="relative z-10">
                <div className="text-5xl mb-6">🔒</div>
                <h2 className="mb-4 text-white">Ready to Enter the Archive?</h2>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                  Create a free account to unlock full access to the archive, save your favorite games, 
                  and join our community of retro gaming enthusiasts.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <Link to="/register">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="group px-10 py-4 bg-gradient-to-r from-[#b537f2] to-[#ff10f0] rounded-2xl hover:shadow-2xl hover:shadow-[#b537f2]/50 transition-all duration-300 flex items-center gap-3 min-w-[200px] justify-center cursor-pointer"
                    >
                      <span>Sign Up Now</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </motion.button>
                  </Link>

                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-10 py-4 bg-[#0a0a0f] border-2 border-[#00f0ff] rounded-2xl text-[#00f0ff] hover:bg-[#00f0ff]/10 hover:shadow-xl hover:shadow-[#00f0ff]/30 transition-all duration-300 min-w-[200px] cursor-pointer"
                    >
                      I Have an Account
                    </motion.button>
                  </Link>
                </div>

                <p className="mt-6 text-gray-500">
                  No credit card required • Free forever
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;