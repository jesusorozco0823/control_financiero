
/**
 * @fileoverview Service for managing savings goals operations via API.
 */
import { apiClient } from '@/lib/api-client';
import type { SavingsGoal } from '@/lib/types';

// Using /todos as a stand-in for goals endpoint from JSONPlaceholder
const goalEndpoints = {
  getGoals: '/todos',
  getGoalById: (id: string | number) => `/todos/${id}`,
  createGoal: '/todos',
  updateGoal: (id: string | number) => `/todos/${id}`,
  deleteGoal: (id: string | number) => `/todos/${id}`,
};

export const goalService = {
  getGoals: (): Promise<SavingsGoal[]> => {
     // We map the todo data to goal data for demonstration
    return apiClient.get<any[]>(goalEndpoints.getGoals).then(todos => 
        todos.slice(0, 3).map(todo => ({ // Just take a few to simulate
            id: todo.id,
            name: todo.title,
            targetAmount: 2000 + todo.id * 100,
            currentAmount: (2000 + todo.id * 100) * (todo.completed ? 1 : 0.4),
            targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        }))
    );
  },

  getGoalById: (id: string | number): Promise<SavingsGoal> => {
    return apiClient.get<any>(goalEndpoints.getGoalById(id)).then(todo => ({
        id: todo.id,
        name: todo.title,
        targetAmount: 2000 + todo.id * 100,
        currentAmount: (2000 + todo.id * 100) * (todo.completed ? 1 : 0.4),
        targetDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    }));
  },

  createGoal: (goalData: Omit<SavingsGoal, 'id'>): Promise<SavingsGoal> => {
    console.log('Simulating creating goal:', goalData);
    return apiClient.post<SavingsGoal>(goalEndpoints.createGoal, goalData);
  },
  
  updateGoal: (id: string | number, goalData: Partial<SavingsGoal>): Promise<SavingsGoal> => {
    console.log(`Simulating updating goal ${id}:`, goalData);
    return apiClient.put<SavingsGoal>(goalEndpoints.updateGoal(id), goalData);
  },

  deleteGoal: (id: string | number): Promise<{}> => {
    console.log(`Simulating deleting goal ${id}`);
    return apiClient.delete<{}>(goalEndpoints.deleteGoal(id));
  },
};
