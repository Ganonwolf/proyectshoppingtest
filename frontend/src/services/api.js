import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
};

export const userAPI = {
  getProfile: () => API.get('/users/profile'),
  updateProfile: (data) => API.put('/users/profile', data),
  resetPassword: (newPassword) => API.post('/users/reset-password', { newPassword }),
};

export const productAPI = {
  getAll: () => API.get('/products'),
  search: (name) => API.get('/products/search', { params: { name } }),
};

export const cartAPI = {
  getCart: () => API.get('/cart'),
  addToCart: (data) => API.post('/cart', data),
  removeFromCart: (productId) => API.delete(`/cart/${productId}`),
};

export const orderAPI = {
  getOrders: () => API.get('/orders'),
  getOrder: (id) => API.get(`/orders/${id}`),
  createOrder: (data) => API.post('/orders', data),
};
