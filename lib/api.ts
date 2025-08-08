// lib/api.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://whatsapp-backend-ggjd.onrender.com/api',
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
