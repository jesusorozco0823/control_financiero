
/**
 * @fileoverview Service for managing user operations via API.
 */
import { apiClient } from '@/lib/api-client';
import type { AppUser } from '@/lib/types';

// Using /users endpoint from JSONPlaceholder
const userEndpoints = {
  getUsers: '/users',
  getUserById: (id: string | number) => `/users/${id}`,
  updateUser: (id: string | number) => `/users/${id}`,
};

export const userService = {
  getUsers: (): Promise<AppUser[]> => {
    // We map the jsonplaceholder user data to our AppUser type
    return apiClient.get<any[]>(userEndpoints.getUsers).then(apiUsers => 
        apiUsers.map((apiUser, index) => ({
            id: apiUser.id,
            uid: `firebase-uid-${apiUser.id}`, // Simulate a firebase UID
            email: apiUser.email,
            name: apiUser.name,
            displayName: apiUser.name,
            // Make the first user an admin for demo purposes
            role: index === 0 ? 'admin' : 'user', 
            status: 'active',
            lastLogin: new Date().toLocaleDateString(),
        } as AppUser))
    );
  },

  getUserById: (id: string | number): Promise<AppUser> => {
    return apiClient.get<any>(userEndpoints.getUserById(id)).then(apiUser => ({
        id: apiUser.id,
        uid: `firebase-uid-${apiUser.id}`,
        email: apiUser.email,
        name: apiUser.name,
        displayName: apiUser.name,
        role: 'user',
        status: 'active',
        lastLogin: new Date().toLocaleDateString(),
    }));
  },
  
  updateUser: (id: string | number, userData: Partial<AppUser>): Promise<AppUser> => {
     console.log(`Simulating updating user ${id}:`, userData);
    return apiClient.put<AppUser>(userEndpoints.updateUser(id), userData);
  },
};
