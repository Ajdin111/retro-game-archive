import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
export const authAPI = {
  register: async (username, email, password) => {
    const response = await api.post('/auth/register', { username, email, password });
    return response.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};
export const gamesAPI = {
  getAll: async () => {
    const response = await api.get('/games');
    return response.data;
  },

  getOne: async (id) => {
    const response = await api.get(`/games/${id}`);
    return response.data;
  },

  create: async (gameData) => {
    const response = await api.post('/games', gameData);
    return response.data;
  },

  update: async (id, gameData) => {
    const response = await api.put(`/games/${id}`, gameData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/games/${id}`);
    return response.data;
  }
};
export const favoritesAPI = {
  getAll: async () => {
    const response = await api.get('/favorites');
    return response.data;
  },

  add: async (gameId) => {
    const response = await api.post(`/favorites/${gameId}`);
    return response.data;
  },

  remove: async (gameId) => {
    const response = await api.delete(`/favorites/${gameId}`);
    return response.data;
  },

  toggle: async (gameId) => {
    const response = await api.post(`/favorites/${gameId}/toggle`);
    return response.data;
  }
};
export const usersAPI = {
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },

  updateProfile: async (username) => {
    const response = await api.put('/users/profile', { username });
    return response.data;
  },

  deleteAccount: async () => {
    const response = await api.delete('/users/account');
    return response.data;
  },

  getAllUsers: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  makeAdmin: async (uid) => {
    const response = await api.put(`/users/${uid}/make-admin`);
    return response.data;
  },

  promoteAdmin: async (uid) => {
    const response = await api.put(`/users/${uid}/promote-admin`);
    return response.data;
  },

  demoteAdmin: async (uid) => {
    const response = await api.put(`/users/${uid}/demote-admin`);
    return response.data;
  },

  getUserById: async (uid) => {
    const response = await api.get(`/users/${uid}`);
    return response.data;
  },

  getUserFavorites: async (uid) => {
    const response = await api.get(`/users/${uid}/favorites`);
    return response.data;
  },

  getLeaderboard: async () => {
    const response = await api.get('/users/public/leaderboard');
    return response.data;
  }
};
export const ratingsAPI = {
  getGameRatings: async (gameId) => {
    const response = await api.get(`/ratings/game/${gameId}`);
    return response.data;
  },

  getUserRating: async (gameId) => {
    const response = await api.get(`/ratings/game/${gameId}/user`);
    return response.data;
  },

  rateGame: async (gameId, rating) => {
    const response = await api.post(`/ratings/game/${gameId}`, { rating });
    return response.data;
  },

  deleteRating: async (gameId) => {
    const response = await api.delete(`/ratings/game/${gameId}`);
    return response.data;
  }
};
export const commentsAPI = {
  getGameComments: async (gameId) => {
    const response = await api.get(`/comments/game/${gameId}`);
    return response.data;
  },

  addComment: async (gameId, text) => {
    const response = await api.post(`/comments/game/${gameId}`, { text });
    return response.data;
  },

  deleteComment: async (commentId) => {
    const response = await api.delete(`/comments/${commentId}`);
    return response.data;
  }
};

export default api;