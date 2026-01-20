import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true,
});

// Interceptor para agregar token de autenticación
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// ============================================
// API Pública (Portfolio)
// ============================================

export const publicApi = {
  getProjects: (params = {}) => api.get('/projects', { params }),
  getProject: (slug) => api.get(`/projects/${slug}`),
  getCategories: () => api.get('/categories'),
  getAbout: () => api.get('/about'),
  sendContact: (data) => api.post('/contact', data),
};

// ============================================
// API Admin
// ============================================

export const adminApi = {
  // Auth
  login: (credentials) => api.post('/admin/login', credentials),
  logout: () => api.post('/admin/logout'),
  getUser: () => api.get('/admin/user'),

  // Dashboard
  getDashboard: () => api.get('/admin/dashboard'),

  // Proyectos
  getProjects: (params = {}) => api.get('/admin/projects', { params }),
  getProject: (id) => api.get(`/admin/projects/${id}`),
  createProject: (data) => api.post('/admin/projects', data),
  updateProject: (id, data) => api.put(`/admin/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`),

  // Imágenes
  uploadImages: (projectId, formData) => 
    api.post(`/admin/projects/${projectId}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteImage: (projectId, imageId) => 
    api.delete(`/admin/projects/${projectId}/images/${imageId}`),
  setCoverImage: (projectId, imageId) => 
    api.post(`/admin/projects/${projectId}/images/${imageId}/cover`),
  reorderImages: (projectId, images) => 
    api.put(`/admin/projects/${projectId}/images/reorder`, { images }),

  // Categorías
  getCategories: () => api.get('/admin/categories'),
  getCategory: (id) => api.get(`/admin/categories/${id}`),
  createCategory: (data) => api.post('/admin/categories', data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`),

  // About
  getAbout: () => api.get('/admin/about'),
  updateAbout: (data) => api.put('/admin/about', data),
  uploadPhoto: (formData) => 
    api.post('/admin/about/photo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  // Mensajes
  getMessages: (params = {}) => api.get('/admin/messages', { params }),
  getMessage: (id) => api.get(`/admin/messages/${id}`),
  deleteMessage: (id) => api.delete(`/admin/messages/${id}`),
  getUnreadCount: () => api.get('/admin/messages/unread-count'),
};