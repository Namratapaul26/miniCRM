import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login page if unauthorized
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const auth = {
  login: () => window.location.href = '/api/auth/google',
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// Customer API calls
export const customers = {
  getAll: () => api.get('/customers'),
  getById: (id) => api.get(`/customers/${id}`),
  create: (data) => api.post('/customers', data),
  update: (id, data) => api.put(`/customers/${id}`, data),
  delete: (id) => api.delete(`/customers/${id}`),
  recordTransaction: (id, amount) => api.post(`/customers/${id}/transactions`, { amount }),
};

// Segment API calls
export const segments = {
  getAll: () => api.get('/segments'),
  getById: (id) => api.get(`/segments/${id}`),
  create: (data) => api.post('/segments', data),
  update: (id, data) => api.put(`/segments/${id}`, data),
  delete: (id) => api.delete(`/segments/${id}`),
  preview: (data) => api.post('/segments/preview', data),
  convertToRules: (description) => api.post('/segments/convert-rules', { description }),
};

// Campaign API calls
export const campaigns = {
  getAll: () => api.get('/campaigns'),
  getById: (id) => api.get(`/campaigns/${id}`),
  create: (data) => api.post('/campaigns', data),
  update: (id, data) => api.put(`/campaigns/${id}`, data),
  delete: (id) => api.delete(`/campaigns/${id}`),
  getCustomers: (id) => api.get(`/campaigns/${id}/customers`),
  getAnalytics: (id) => api.get(`/campaigns/${id}/analytics`),
  activate: (id) => api.post(`/campaigns/${id}/activate`),
  stop: (id) => api.post(`/campaigns/${id}/stop`),
  suggestMessages: (data) => api.post('/campaigns/suggest-messages', data),
};

// Dashboard API calls
export const dashboard = {
  getStats: () => api.get('/dashboard/stats'),
  getRecentActivity: () => api.get('/dashboard/activity'),
};

export default api; 