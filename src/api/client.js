import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getToken, removeToken } from '../utils/storage';

let logoutCallback = null;

export const setLogoutCallback = (callback) => {
  logoutCallback = callback;
};

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

export const setAuthToken = (token) => {
  if (token) {
    apiClient.defaults.headers.common['authorization'] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common['authorization'];
  }
};

apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await getToken();
      if (token) {
        config.headers.authorization = `Bearer ${token}`;
      }
      return config;
    } catch (error) {
      return Promise.reject(error);
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    
    if (status === 401) {
      await removeToken();
      setAuthToken(null);
      
      if (logoutCallback) {
        logoutCallback();
      }
    }

    const errorMessage = error.response?.data?.message || error.message || 'Error desconocido';
    
    return Promise.reject({
      status,
      message: errorMessage,
      originalError: error,
    });
  }
);

