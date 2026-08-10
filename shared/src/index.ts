export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id?: string;
  amount: number;
  description: string;
  category: string;
  type: TransactionType;
  date: string;
}

export interface CreateTransactionDto {
  amount: number;
  description: string;
  category: string;
  type: TransactionType;
  date: string;
}

export interface UpdateTransactionDto {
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
