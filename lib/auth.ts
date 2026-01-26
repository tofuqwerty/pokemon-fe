import { api, setToken, removeToken, getToken } from './api';
import { LoginResponse } from '@/@types/api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export const authService = {
  // Login
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    console.log('Attempting login...');
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    
    // API uses "status" not "success", and "access_token" with underscore!
    if (response.status && response.data && response.data.access_token) {
      const token = response.data.access_token;
      console.log('✅ Token received, saving...', token.substring(0, 30) + '...');
      setToken(token);
      console.log('✅ Token saved successfully');
    } else {
      console.error('❌ No token in response');
    }
    
    return response.data;
  },

  // Logout
  logout: async (): Promise<void> => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeToken();
    }
  },

  // Check if user is authenticated
  isAuthenticated: (): boolean => {
    return !!getToken();
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch {
      removeToken();
      return null;
    }
  },
};