import type { Transaction, Category, Account, SavingsGoal } from './types';
import {
  Landmark,
  PiggyBank,
  Receipt,
  Salad,
  Car,
  Home,
  Briefcase,
  Gift,
  Coins,
  ArrowRightLeft,
} from 'lucide-react';

export const categories: Category[] = [
  { id: 'cat1', name: 'Salary', type: 'income', icon: Briefcase },
  { id: 'cat2', name: 'Investments', type: 'income', icon: Landmark },
  { id: 'cat3', name: 'Gifts Received', type: 'income', icon: Gift },
  { id: 'cat4', name: 'Food & Dining', type: 'expense', icon: Salad },
  { id: 'cat5', name: 'Transportation', type: 'expense', icon: Car },
  { id: 'cat6', name: 'Housing', type: 'expense', icon: Home },
  { id: 'cat7', name: 'Bills & Utilities', type: 'expense', icon: Receipt },
  { id: 'cat8', name: 'Other Income', type: 'income', icon: Coins },
  { id: 'cat9', name: 'Other Expense', type: 'expense', icon: ArrowRightLeft },
];

export const accounts: Account[] = [
  { id: 'acc1', name: 'Main Bank Account', type: 'Bank' },
  { id: 'acc2', name: 'Savings Account', type: 'Bank' },
  { id: 'acc3', name: 'Credit Card', type: 'Card' },
  { id: 'acc4', name: 'Cash', type: 'Cash' },
];

export const transactions: Transaction[] = [
  { id: 'trx1', date: '2024-07-01', description: 'Monthly Salary', amount: 5000, type: 'income', category: 'Salary', account: 'Main Bank Account' },
  { id: 'trx2', date: '2024-07-02', description: 'Groceries', amount: 150, type: 'expense', category: 'Food & Dining', account: 'Credit Card' },
  { id: 'trx3', date: '2024-07-03', description: 'Gasoline', amount: 40, type: 'expense', category: 'Transportation', account: 'Credit Card' },
  { id: 'trx4', date: '2024-07-05', description: 'Rent Payment', amount: 1200, type: 'expense', category: 'Housing', account: 'Main Bank Account' },
  { id: 'trx5', date: '2024-07-05', description: 'Electricity Bill', amount: 75, type: 'expense', category: 'Bills & Utilities', account: 'Main Bank Account' },
  { id: 'trx6', date: '2024-07-10', description: 'Dinner with friends', amount: 60, type: 'expense', category: 'Food & Dining', account: 'Credit Card' },
  { id: 'trx7', date: '2024-07-15', description: 'Stock Dividend', amount: 200, type: 'income', category: 'Investments', account: 'Savings Account' },
  { id: 'trx8', date: '2024-07-18', description: 'Coffee Shop', amount: 5, type: 'expense', category: 'Food & Dining', account: 'Cash' },
  { id: 'trx9', date: '2024-07-20', description: 'Public Transport', amount: 25, type: 'expense', category: 'Transportation', account: 'Cash' },
  { id: 'trx10', date: '2024-07-22', description: 'Birthday Gift', amount: 50, type: 'income', category: 'Gifts Received', account: 'Cash' },
  { id: 'trx11', date: '2024-07-25', description: 'Internet Bill', amount: 60, type: 'expense', category: 'Bills & Utilities', account: 'Main Bank Account' },
  { id: 'trx12', date: '2024-07-28', description: 'Lunch at work', amount: 15, type: 'expense', category: 'Food & Dining', account: 'Credit Card' },
];

export const evolutionData = [
  { month: 'Jan', income: 4000, expenses: 2400 },
  { month: 'Feb', income: 3000, expenses: 2210 },
  { month: 'Mar', income: 5000, expenses: 2290 },
  { month: 'Apr', income: 4780, expenses: 2000 },
  { month: 'May', income: 5890, expenses: 2181 },
  { month: 'Jun', income: 4390, expenses: 2500 },
  { month: 'Jul', income: 5490, expenses: 2100 },
];

export const savingsGoals: SavingsGoal[] = [
    { id: 'goal1', month: 'July 2024', monthlyIncome: 5250, goalPercentage: 20, goalAmount: 1050, actualSaved: 800, status: 'pending' },
    { id: 'goal2', month: 'June 2024', monthlyIncome: 5000, goalPercentage: 20, goalAmount: 1000, actualSaved: 1100, status: 'achieved' },
    { id: 'goal3', month: 'May 2024', monthlyIncome: 5000, goalPercentage: 15, goalAmount: 750, actualSaved: 750, status: 'achieved' },
    { id: 'goal4', month: 'April 2024', monthlyIncome: 4800, goalPercentage: 20, goalAmount: 960, actualSaved: 800, status: 'missed' },
    { id: 'goal5', month: 'March 2024', monthlyIncome: 4800, goalPercentage: 15, goalAmount: 720, actualSaved: 850, status: 'achieved' },
];
