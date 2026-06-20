import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
})

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Auth endpoints
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
}

// Profile endpoints
export const profileAPI = {
  getMyProfile: () => api.get('/profile/me/profile'),
  getUserProfile: (userId) => api.get(`/profile/${userId}`),
  updateProfile: (data) => api.put('/profile/me', data),
}

// Discovery endpoints
export const discoverAPI = {
  getUsers: () => api.get('/discover/users'),
  likeUser: (userId) => api.post('/discover/like', { liked_user_id: userId }),
  rejectUser: (userId) => api.post('/discover/reject', { rejected_user_id: userId }),
}

// Matches endpoints
export const matchesAPI = {
  getMatches: () => api.get('/matches/'),
  getMessages: (matchId) => api.get(`/matches/${matchId}/messages`),
  sendMessage: (matchId, content) => api.post(`/matches/${matchId}/messages`, { 
    recipient_id: 0, // Will be set by backend
    content 
  }),
  deleteMatch: (matchId) => api.delete(`/matches/${matchId}`),
}

export default api
