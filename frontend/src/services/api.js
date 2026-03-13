import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to request if exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ===== AUTH SERVICES =====
export const authService = {
  login: (uname, pass) => api.post('/login', { uname, pass }),
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getToken: () => localStorage.getItem('token'),
  getUser: () => JSON.parse(localStorage.getItem('user') || '{}')
};

// ===== USER SERVICES (PUBLIC) =====
export const publicUserService = {
  getActiveUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`)
};

// ===== CATEGORY SERVICES (PUBLIC) =====
export const publicCategoryService = {
  getActiveCategories: () => api.get('/categories'),
  getCategoryById: (id) => api.get(`/categories/${id}`)
};

// ===== ADMIN USER SERVICES (PROTECTED) =====
export const adminUserService = {
  createUser: (userData) => api.post('/admin/users', userData),
  getAllUsers: () => api.get('/admin/users'),
  updateUser: (id, userData) => api.put(`/admin/users/${id}`, userData),
  toggleUserStatus: (id) => api.patch(`/admin/users/${id}/toggle-status`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getDeletedUsers: () => api.get('/admin/users/trash/deleted'),
  restoreUser: (id) => api.patch(`/admin/users/${id}/restore`)
};

// ===== ADMIN CATEGORY SERVICES (PROTECTED) =====
export const adminCategoryService = {
  createCategory: (categoryData) => api.post('/admin/categories', categoryData),
  getAllCategories: () => api.get('/admin/categories'),
  updateCategory: (id, categoryData) => api.put(`/admin/categories/${id}`, categoryData),
  toggleCategoryStatus: (id) => api.patch(`/admin/categories/${id}/toggle-status`),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`),
  getDeletedCategories: () => api.get('/admin/categories/trash/deleted'),
  restoreCategory: (id) => api.patch(`/admin/categories/${id}/restore`)
};

export default api;
