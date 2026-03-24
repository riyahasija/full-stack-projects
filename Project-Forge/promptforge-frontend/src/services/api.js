import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const promptService = {
  optimize: (data) => API.post('/optimize-prompt', data).then(r => r.data),
  getHistory: (limit = 20) => API.get(`/prompt-history?limit=${limit}`).then(r => r.data),
  deletePrompt: (id) => API.delete(`/prompt-history/${id}`).then(r => r.data),
};
