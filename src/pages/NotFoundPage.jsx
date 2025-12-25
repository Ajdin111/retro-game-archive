import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, Gamepad2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export function NotFoundPage() {
  const navigate = useNavigate();
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    // Easter egg: Click to increase score
    const handleClick = () => {
      if (!gameOver) {
        setScore(prev => prev + 100);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [gameOver]);

  const handleGameOver = () => {
    setGameOver(true);
    setLives(0);
  };

  const handleRespawn = () => {
    setScore(0);
    setLives(3);
    setGameOver(false);
    navigate('/games');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 retro-grid opacity-20" />
      
      {/* Floating Pixels */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#b537f2]"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-16">
        <div className="max-w-4xl w-full">
          {/* Retro Game HUD */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between mb-8 px-4"
          >
            <div className="bg-[#1a1a2e] border-2 border-[#00f0ff] rounded-xl px-6 py-3">
              <div className="text-xs text-[#00f0ff] mb-1">SCORE</div>
              <div className="text-2xl font-bold text-white font-mono">{score.toString().padStart(6, '0')}</div>
            </div>
            
            <div className="bg-[#1a1a2e] border-2 border-[#ff10f0] rounded-xl px-6 py-3">
              <div className="text-xs text-[#ff10f0] mb-1">LIVES</div>
              <div className="text-2xl font-bold text-white">
                {[...Array(3)].map((_, i) => (
                  <span key={i} className={i < lives ? 'text-red-500' : 'text-gray-700'}>
                    ❤️
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main 404 Content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-[#1a1a2e] rounded-3xl p-12 border-4 border-[#b537f2] shadow-2xl text-center relative overflow-hidden"
          >
            {/* Glitch Effect Background */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[#00f0ff]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 33%, 0 33%)' }} />
              <div className="absolute inset-0 bg-[#ff10f0]" style={{ clipPath: 'polygon(0 33%, 100% 33%, 100% 66%, 0 66%)' }} />
              <div className="absolute inset-0 bg-[#39ff14]" style={{ clipPath: 'polygon(0 66%, 100% 66%, 100% 100%, 0 100%)' }} />
            </div>

            <div className="relative z-10">
              {/* Animated 404 */}
              <motion.div
                animate={{
                  textShadow: [
                    '0 0 10px #b537f2, 0 0 20px #b537f2, 0 0 30px #b537f2',
                    '0 0 20px #00f0ff, 0 0 30px #00f0ff, 0 0 40px #00f0ff',
                    '0 0 10px #b537f2, 0 0 20px #b537f2, 0 0 30px #b537f2',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-6"
              >
                <h1 className="text-9xl font-bold bg-gradient-to-r from-[#b537f2] via-[#00f0ff] to-[#ff10f0] bg-clip-text text-transparent font-mono">
                  404
                </h1>
              </motion.div>

              {/* Game Over Message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                  <Gamepad2 className="w-10 h-10 text-[#ff10f0]" />
                  GAME OVER
                  <Gamepad2 className="w-10 h-10 text-[#00f0ff]" />
                </h2>
                
                <p className="text-xl text-gray-300 mb-2">
                  You ventured into the <span className="text-[#b537f2] font-bold">FORBIDDEN ZONE</span>
                </p>
                <p className="text-gray-400 mb-8">
                  This page doesn't exist in our retro game archive... yet! 🎮
                </p>
              </motion.div>

              {/* Funny Messages Carousel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-[#0a0a0f] rounded-2xl p-6 mb-8 border-2 border-[#00f0ff]/30"
              >
                <div className="text-[#00f0ff] font-mono text-sm mb-2">ERROR_MESSAGE.TXT</div>
                <motion.p
                  animate={{
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-gray-300 italic"
                >
                  {[
                    "🕹️ Your princess is in another URL...",
                    "👾 This page has been abducted by Space Invaders!",
                    "🍄 Sorry Mario, but this page is in another castle!",
                    "🎯 Achievement Unlocked: Found a page that doesn't exist!",
                    "⚡ Game cartridge not found. Please blow on it and try again.",
                    "🎮 Press START to continue... just kidding, there's nothing here!",
                  ][Math.floor(score / 500) % 6]}
                </motion.p>
              </motion.div>

              {/* Konami Code Easter Egg */}
              <div className="mb-8">
                <p className="text-xs text-gray-600 mb-2">💡 Secret: Click anywhere to increase your score!</p>
                {score >= 1000 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-[#39ff14]/20 border border-[#39ff14] rounded-xl p-3 inline-block"
                  >
                    <p className="text-[#39ff14] text-sm font-bold">
                      🏆 ACHIEVEMENT: Click Master! You clicked {score / 100} times!
                    </p>
                  </motion.div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <motion.button
                  onClick={handleRespawn}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px #b537f2' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#b537f2] to-[#ff10f0] rounded-xl
                           font-bold text-lg flex items-center gap-3 shadow-lg hover:shadow-[#b537f2]/50
                           transition-all duration-300"
                >
                  <Home className="w-5 h-5" />
                  RESPAWN (Home)
                </motion.button>

                <motion.button
                  onClick={() => navigate('/games')}
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px #00f0ff' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-[#00f0ff] to-[#0080ff] rounded-xl
                           font-bold text-lg flex items-center gap-3 shadow-lg hover:shadow-[#00f0ff]/50
                           transition-all duration-300"
                >
                  <Search className="w-5 h-5" />
                  FIND GAMES
                </motion.button>
              </div>

              {/* Retro Continue Prompt */}
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="mt-12"
              >
                <p className="text-gray-500 text-sm font-mono">
                  ▶ PRESS ANY BUTTON TO CONTINUE ◀
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Retro Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 text-center"
          >
            <div className="bg-[#1a1a2e] border border-[#b537f2]/30 rounded-xl p-4 inline-block">
              <p className="text-gray-500 text-xs font-mono mb-2">GAME TIPS:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-gray-400">
                <div>🎮 Use navigation menu</div>
                <div>🔍 Check the URL</div>
                <div>🏠 Return to homepage</div>
              </div>
            </div>
          </motion.div>

          {/* Hidden Easter Egg Counter */}
          {score >= 3000 && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="fixed top-4 right-4 bg-[#39ff14] text-[#0a0a0f] px-6 py-3 rounded-xl font-bold text-xl z-50 border-4 border-[#0a0a0f]"
            >
              🎉 GODLIKE! {score} POINTS!
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;