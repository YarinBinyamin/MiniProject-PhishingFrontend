import axios from 'axios';
// Makes HTTP calls to backend (login, get tutorials, etc.)

//This is the last "infrastructure" piece before we start building actual pages!
//  axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Automatically attach JWT token to every request
// runs before each request is sent
api.interceptors.request.use(
  (config) => { //  the request configuration (URL, headers, method, etc.
    const token = localStorage.getItem('token'); // Check if JWT token exists in browser storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // If token exists, add it to request headers so the backend can verify the user's identity
    }
    return config; // Send the modified config forward
  },
  (error) => Promise.reject(error)
);

// Handle responses and errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) { // Unauthorized error from backend
      // Token expired or invalid - clear auth and redirect
      localStorage.removeItem('token'); // Remove token from storage
      localStorage.removeItem('user'); // Remove user info from storage
      window.location.href = '/login'; // Redirect to login page
    }
    return Promise.reject(error);
  }
);

// ============ AUTH ============
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),// credentials is an object with email and password 
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me')
};

// ============ TUTORIALS ============
export const tutorialsAPI = {
  getAll: () => api.get('/tutorials'),
  getById: (id) => api.get(`/tutorials/${id}`),
  complete: (id) => api.post(`/tutorials/${id}/complete`)
};

// ============ QUIZZES ============
export const quizzesAPI = {
  getByTutorial: (tutorialId) => api.get(`/quizzes/${tutorialId}`),
  submit: (quizId, answers) => api.post(`/quizzes/${quizId}/submit`, { answers })
};

// ============ CAMPAIGNS (CISO) ============
export const campaignsAPI = {
  getAll: () => api.get('/campaigns'),
  create: (campaignData) => api.post('/campaigns', campaignData),
  send: (campaignId) => api.post(`/campaigns/${campaignId}/send`),
  getStats: (campaignId) => api.get(`/campaigns/${campaignId}/stats`)
};

// ============ USERS (CISO) ============
export const usersAPI = {
  getAll: () => api.get('/users'),
  create: (userData) => api.post('/users', userData),
  update: (userId, userData) => api.put(`/users/${userId}`, userData),
  delete: (userId) => api.delete(`/users/${userId}`),
  resetPassword: (userId, newPassword) => api.post(`/users/${userId}/reset-password`, { newPassword })
};

// ============ STATISTICS (CISO) ============
export const statsAPI = {
  company: () => api.get('/stats/company'),
  user: (userId) => api.get(`/stats/user/${userId}`)
};

// ============ PROGRESS ============
export const progressAPI = {
  getMy: () => api.get('/progress/my')
};

export default api;