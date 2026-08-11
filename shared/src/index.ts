export type TransactionType = 'income' | 'expense';

export interface Account {
  id?: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'cash';
  balance: number;
}

export interface CreateAccountDto {
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'cash';
  initialBalance: number;
}

export interface Transaction {
  id?: string;
  accountId?: string;
  amount: number;
  description: string;
  category: string;
  type: TransactionType;
  date: string;
}

export interface CreateTransactionDto {
  accountId?: string;
  amount: number;
  description: string;
  category: string;
  type: TransactionType;
  date: string;
}

export interface UpdateTransactionDto {
  accountId?: string;
  amount?: number;
  description?: string;
  category?: string;
  type?: TransactionType;
  date?: string;
}

export interface AIInsights {
  predictedSpending: number;
  recommendedBudget: number;
  insights: string[];
  confidence: number;
  generatedAt: string;
}

export interface Category {
  id?: string;
  name: string;
  color?: string;
}

export interface BudgetLimit {
  id?: string;
  category: string;
  amount: number;
  month: string; // e.g., "YYYY-MM"
}

export interface CategorySummary {
  category: string;
  limit: number;
  spentAmount: number;
  remainingAmount: number;
}

export interface BudgetSummary {
  month: string;
  totalIncome: number;
  totalPlannedExpenses: number;
  totalSpent: number;
  netCashFlow: number;
  categories: CategorySummary[];
  accounts: Account[];
  netWorth: number;
}

