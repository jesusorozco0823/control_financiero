/**
 * @fileoverview Service for managing authentication via API.
 */
import { apiClient } from '@/lib/api-client';
import type { AppUser, AuthResponse } from '@/lib/types';

const AUTH_TOKEN_KEY = 'authToken';
const USER_INFO_KEY = 'userInfo';

const authEndpoints = {
    login: '/users/1', // IMPORTANT: Replace with your actual login endpoint e.g., /auth/login
};

export const authService = {
  // NOTE: In a real app, the login endpoint would be something like `/auth/login`
  // and would expect a POST request with email and password.
  // JSONPlaceholder doesn't have a login endpoint, so we simulate it by fetching a user
  // and creating a dummy token.
  login: async (email: string, password: string): Promise<AuthResponse> => {
    
    // ** SIMULATION START **
    // In your real backend, you would do:
    // const response = await apiClient.post<AuthResponse>(authEndpoints.login, { email, password });
    const user = await apiClient.get<AppUser>(authEndpoints.login);
    const response: AuthResponse = {
        token: `dummy-token-for-${user.email}`,
        user: { ...user, role: 'admin' }, // Force admin role for demo
    }
    // ** SIMULATION END **

    if (response.token && response.user) {
      localStorage.setItem(AUTH_TOKEN_KEY, response.token);
      localStorage.setItem(USER_INFO_KEY, JSON.stringify(response.user));
    }
    return response;
  },

  logout: (): void => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(USER_INFO_KEY);
  },

  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(AUTH_TOKEN_KEY);
  },

  getCurrentUser: (): AppUser | null => {
    if (typeof window === 'undefined') return null;
    const userJson = localStorage.getItem(USER_INFO_KEY);
    if (!userJson) return null;
    try {
      return JSON.parse(userJson) as AppUser;
    } catch (e) { {
      console.error("Failed to parse user info from localStorage", e);
      return null;
    }}
  },

  isAuthenticated: (): boolean => {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem(AUTH_TOKEN_KEY);
  }
};
