import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import  HomePage  from './pages/HomePage';
import  AboutPage  from './pages/AboutPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { GamesPage } from './pages/GamesPage';
import { GameDetailsPage } from './pages/GameDetailsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { ProfilePage } from './pages/ProfilePage';
import { AdminPage } from './pages/AdminPage';
import { PublicProfilePage } from './pages/PublicProfilePage';
import { CommunityPage } from './pages/CommunityPage';
import { NotFoundPage } from './pages/NotFoundPage'; // ADD THIS

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('currentUser');
    
    if (token && user) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(user));
    }
    
    setLoading(false);
  }, []);

  const handleLogin = () => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🎮</div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/games" /> : <LoginPage onLogin={handleLogin} />} 
        />
        <Route 
          path="/register" 
          element={isAuthenticated ? <Navigate to="/games" /> : <RegisterPage />} 
        />
        <Route 
          path="/games" 
          element={isAuthenticated ? <GamesPage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/game/:id" 
          element={isAuthenticated ? <GameDetailsPage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/favorites" 
          element={isAuthenticated ? <FavoritesPage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/profile" 
          element={isAuthenticated ? <ProfilePage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/admin" 
          element={isAuthenticated ? <AdminPage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/community" 
          element={isAuthenticated ? <CommunityPage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        <Route 
          path="/user/:userId" 
          element={isAuthenticated ? <PublicProfilePage onLogout={handleLogout} currentUser={currentUser} /> : <Navigate to="/login" />} 
        />
        
        {/* ADD THIS CATCH-ALL ROUTE AT THE VERY END */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}

export default App;