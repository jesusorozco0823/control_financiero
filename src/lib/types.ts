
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
  uid?: string; // This might be deprecated if not used from a token
  email: string | null;
  name: string | null;
  displayName?: string | null;
  role: 'admin' | 'user';
  status?: 'active' | 'disabled';
  lastLogin?: string;
}

export type AuthResponse = {
  token: string;
  user: AppUser;
}
