
/**
 * @fileoverview Service for managing account operations via API.
 */
import { apiClient } from '@/lib/api-client';
import type { Account } from '@/lib/types';

// Using /users as a stand-in for accounts endpoint from JSONPlaceholder
const accountEndpoints = {
  getAccounts: '/users',
  getAccountById: (id: string | number) => `/users/${id}`,
  createAccount: '/users',
  updateAccount: (id: string | number) => `/users/${id}`,
  deleteAccount: (id: string | number) => `/users/${id}`,
};

// Simulate API calls for accounts
export const accountService = {
  getAccounts: (): Promise<Account[]> => {
    // We map the user data to account data for demonstration
    return apiClient.get<any[]>(accountEndpoints.getAccounts).then(users => 
        users.map(user => ({
            id: user.id,
            name: `${user.username}'s Bank`, // Simulate account name
            type: 'Bank' // Simulate account type
        }))
    );
  },

  getAccountById: (id: string | number): Promise<Account> => {
    return apiClient.get<any>(accountEndpoints.getAccountById(id)).then(user => ({
        id: user.id,
        name: `${user.username}'s Bank`,
        type: 'Bank'
    }));
  },

  createAccount: (accountData: Omit<Account, 'id'>): Promise<Account> => {
    console.log('Simulating creating account:', accountData);
    // JSONPlaceholder doesn't really create, it just returns the sent object with a new ID
    return apiClient.post<Account>(accountEndpoints.createAccount, accountData);
  },
  
  updateAccount: (id: string | number, accountData: Partial<Account>): Promise<Account> => {
     console.log(`Simulating updating account ${id}:`, accountData);
    return apiClient.put<Account>(accountEndpoints.updateAccount(id), accountData);
  },

  deleteAccount: (id: string | number): Promise<{}> => {
    console.log(`Simulating deleting account ${id}`);
    return apiClient.delete<{}>(accountEndpoints.deleteAccount(id));
  },
};
