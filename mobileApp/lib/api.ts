import { AIInsights, Transaction, BudgetSummary, BudgetLimit, CreateTransactionDto } from '@budget-tracker/shared';
import Constants from 'expo-constants';

const API_URL =
  (Constants.expoConfig?.extra?.apiUrl as string | undefined) ??
  'http://localhost:3001';

export async function fetchTransactions(): Promise<Transaction[]> {
  const response = await fetch(`${API_URL}/api/transactions`);

  if (!response.ok) {
    throw new Error(`Failed to fetch transactions: ${response.statusText}`);
  }

  return response.json() as Promise<Transaction[]>;
}

export async function fetchAIInsights(): Promise<AIInsights> {
  const response = await fetch(`${API_URL}/api/prediction`);

  if (!response.ok) {
    throw new Error(`Failed to fetch AI insights: ${response.statusText}`);
  }

  return response.json() as Promise<AIInsights>;
}

export async function fetchBudgetSummary(month?: string): Promise<BudgetSummary> {
  const url = month ? `${API_URL}/api/budget/summary?month=${month}` : `${API_URL}/api/budget/summary`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch budget summary: ${response.statusText}`);
  }

  return response.json() as Promise<BudgetSummary>;
}

export async function setBudgetLimit(category: string, amount: number, month: string): Promise<BudgetLimit> {
  const response = await fetch(`${API_URL}/api/budget/limit`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ category, amount, month }),
  });

  if (!response.ok) {
    throw new Error(`Failed to set budget limit: ${response.statusText}`);
  }

  return response.json() as Promise<BudgetLimit>;
}

export async function createTransaction(dto: CreateTransactionDto): Promise<Transaction> {
  const response = await fetch(`${API_URL}/api/transactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    throw new Error(`Failed to create transaction: ${response.statusText}`);
  }

  return response.json() as Promise<Transaction>;
}
