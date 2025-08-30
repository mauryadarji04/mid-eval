import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'community' | 'authority';
  avatar?: string;
  points: number;
  badge: string;
  reportsSubmitted?: number;
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem('auth_token');
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await apiService.getCurrentUser();
      setUser(response.user);
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('auth_token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      const response = await apiService.login(email, password);
      setUser(response.user);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Login failed');
      throw error;
    }
  };

  const register = async (email: string, password: string, name: string, role: string) => {
    try {
      setError(null);
      const response = await apiService.register(email, password, name, role);
      setUser(response.user);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Registration failed');
      throw error;
    }
  };

  const oauthLogin = async (provider: string, userData: any, role: string) => {
    try {
      setError(null);
      const response = await apiService.oauthLogin(
        provider,
        userData.id,
        userData.email,
        userData.name,
        userData.avatar,
        role
      );
      setUser(response.user);
      return response;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'OAuth login failed');
      throw error;
    }
  };

  const logout = () => {
    apiService.logout();
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    oauthLogin,
    logout,
    isAuthenticated: !!user,
  };
}