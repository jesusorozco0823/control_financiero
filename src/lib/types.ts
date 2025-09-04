
export type Transaction = {
  id?: string | number;
  userId?: string | number;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  account: string;
};

export type Category = {
  id?: string | number;
  name: string;
  type: 'income' | 'expense';
  icon: React.ComponentType<{ className?: string }>;
};

export type Account = {
  id: string | number;
  name: string;
  type: 'Bank' | 'Cash' | 'Card';
};

export type SavingsGoal = {
  id?: string | number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
};

export type AppUser = {
  id: string | number;
  uid: string;
  email: string | null;
  name: string | null; // From JSON placeholder
  displayName: string | null; // Original
  role: 'admin' | 'user';
  status: 'active' | 'disabled';
  lastLogin: string;
}
