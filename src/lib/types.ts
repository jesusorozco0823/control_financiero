
export type Transaction = {
  id?: string;
  userId?: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  account: string;
};

export type Category = {
  id?: string;
  name: string;
  type: 'income' | 'expense';
  icon: React.ComponentType<{ className?: string }>;
};

export type Account = {
  id: string;
  name: string;
  type: 'Bank' | 'Cash' | 'Card';
};

export type SavingsGoal = {
  id?: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
};

export type AppUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  role: 'admin' | 'user';
  status: 'active' | 'disabled';
  lastLogin: string;
}
