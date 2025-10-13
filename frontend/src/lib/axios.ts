import axios from 'axios';
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// Create Axios instance
const api: AxiosInstance = axios.create({
  baseURL:
    import.meta.env.MODE === 'development'
      ? 'http://localhost:3000/api'
      : '/api',
});

// Define a type for the getToken function
type GetTokenFn = () => Promise<string | null>;

// We'll dynamically set Clerk's getToken from React
let getTokenFn: GetTokenFn | null = null;

/**
 * Called once inside a React component (e.g., App.tsx)
 * to register Clerk's getToken function.
 */
export const setAuthTokenGetter = (fn: GetTokenFn): void => {
  getTokenFn = fn;
};

// Axios interceptor to automatically attach the Clerk token
api.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  if (getTokenFn) {
    const token = await getTokenFn();
    if (token) {
      config.headers = config.headers ?? {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
