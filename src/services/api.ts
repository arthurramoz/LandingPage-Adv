import axios from 'axios';
import { localStorageKeys } from '@/utils/localStorageKeys';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(config => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem(localStorageKeys.accessToken);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(localStorageKeys.user);
        localStorage.removeItem(localStorageKeys.accessToken);
        localStorage.removeItem(localStorageKeys.refreshToken);
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  },
);
