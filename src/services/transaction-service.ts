
/**
 * @fileoverview Service for managing transaction operations via API.
 */
import { apiClient } from '@/lib/api-client';
import type { Transaction } from '@/lib/types';

// Using /posts as a stand-in for transactions endpoint from JSONPlaceholder
const transactionEndpoints = {
  getTransactions: '/posts',
  getTransactionById: (id: string | number) => `/posts/${id}`,
  createTransaction: '/posts',
  updateTransaction: (id: string | number) => `/posts/${id}`,
  deleteTransaction: (id: string | number) => `/posts/${id}`,
};

export const transactionService = {
  getTransactions: (): Promise<Transaction[]> => {
     // We map the post data to transaction data for demonstration
    return apiClient.get<any[]>(transactionEndpoints.getTransactions).then(posts => 
        posts.slice(0, 10).map(post => ({ // Just take a few to simulate
            id: post.id,
            date: new Date(Date.now() - post.id * 24 * 60 * 60 * 1000).toISOString(),
            description: post.title.split(' ')[0] + ' ' + post.title.split(' ')[1],
            amount: post.id * 25,
            type: post.id % 3 === 0 ? 'income' : 'expense',
            category: post.id % 2 === 0 ? 'Comida y Cena' : 'Transporte',
            account: post.id % 2 === 0 ? 'Tarjeta de Crédito' : 'Efectivo',
        } as Transaction))
    );
  },

  getTransactionById: (id: string | number): Promise<Transaction> => {
    return apiClient.get<any>(transactionEndpoints.getTransactionById(id)).then(post => ({
        id: post.id,
        date: new Date().toISOString(),
        description: post.title,
        amount: post.id * 25,
        type: 'expense',
        category: 'Comida y Cena',
        account: 'Tarjeta de Crédito',
    }));
  },

  createTransaction: (transactionData: Omit<Transaction, 'id'>): Promise<Transaction> => {
    console.log('Simulating creating transaction:', transactionData);
    return apiClient.post<Transaction>(transactionEndpoints.createTransaction, transactionData);
  },
  
  updateTransaction: (id: string | number, transactionData: Partial<Transaction>): Promise<Transaction> => {
    console.log(`Simulating updating transaction ${id}:`, transactionData);
    return apiClient.put<Transaction>(transactionEndpoints.updateTransaction(id), transactionData);
  },

  deleteTransaction: (id: string | number): Promise<{}> => {
    console.log(`Simulating deleting transaction ${id}`);
    return apiClient.delete<{}>(transactionEndpoints.deleteTransaction(id));
  },
};
