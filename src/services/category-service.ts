
/**
 * @fileoverview Service for managing category operations via API.
 */
import { apiClient } from '@/lib/api-client';
import type { Category } from '@/lib/types';

// Using /users as a stand-in for categories endpoint from JSONPlaceholder
// In a real app, this would be /categories
const categoryEndpoints = {
  getCategories: '/users',
  getCategoryById: (id: string | number) => `/users/${id}`,
  createCategory: '/users',
  updateCategory: (id: string | number) => `/users/${id}`,
  deleteCategory: (id: string | number) => `/users/${id}`,
};

export const categoryService = {
  getCategories: (): Promise<Omit<Category, 'icon'>[]> => {
    // We map the user data to category data for demonstration
    return apiClient.get<any[]>(categoryEndpoints.getCategories).then(users => 
        users.slice(0, 5).map(user => ({ // Just take first 5 to simulate
            id: user.id,
            name: user.company.bs.split(' ')[0], // Simulate category name
            type: user.id % 2 === 0 ? 'expense' : 'income', // Simulate type
        }))
    );
  },

  getCategoryById: (id: string | number): Promise<Omit<Category, 'icon'>> => {
    return apiClient.get<any>(categoryEndpoints.getCategoryById(id)).then(user => ({
        id: user.id,
        name: user.company.bs.split(' ')[0],
        type: user.id % 2 === 0 ? 'expense' : 'income',
    }));
  },

  createCategory: (categoryData: Omit<Category, 'id' | 'icon'>): Promise<Category> => {
    console.log('Simulating creating category:', categoryData);
    return apiClient.post<Category>(categoryEndpoints.createCategory, categoryData);
  },
  
  updateCategory: (id: string | number, categoryData: Partial<Omit<Category, 'id' | 'icon'>>): Promise<Category> => {
    console.log(`Simulating updating category ${id}:`, categoryData);
    return apiClient.put<Category>(categoryEndpoints.updateCategory(id), categoryData);
  },

  deleteCategory: (id: string | number): Promise<{}> => {
    console.log(`Simulating deleting category ${id}`);
    return apiClient.delete<{}>(categoryEndpoints.deleteCategory(id));
  },
};
