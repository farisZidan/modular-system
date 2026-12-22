import axios from 'axios';
const API_BASE_URL = 'http://localhost:3000';
export const TOKEN_STORAGE_KEY = 'jwt_token';
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
// Request Interceptor: sisipkan Bearer Token otomatis dari localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);
// Response Interceptor: bersihkan token jika server merespons 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    return Promise.reject(error);
  },
);
export const loginUser = async (username, password) => {
  const response = await api.post('/auth/login', { username, password });
  const { access_token } = response.data;
  localStorage.setItem(TOKEN_STORAGE_KEY, access_token);
  return access_token;
};
export const logoutUser = () => {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
};
export default api;
