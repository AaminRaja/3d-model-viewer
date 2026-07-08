import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// Attach admin JWT token automatically if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getModels = () => api.get('/models').then((res) => res.data);

export const getModel = (id) => api.get(`/models/${id}`).then((res) => res.data);

export const uploadModel = (formData) =>
  api
    .post('/models', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data);

export const updateModel = (id, data) =>
  api.put(`/models/${id}`, data).then((res) => res.data);

export const deleteModel = (id) => api.delete(`/models/${id}`).then((res) => res.data);

export const adminLogin = (username, password) =>
  api.post('/auth/login', { username, password }).then((res) => res.data);

export default api;
