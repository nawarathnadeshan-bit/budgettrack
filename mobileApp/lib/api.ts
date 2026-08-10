import { AIInsights, Transaction } from '@budget-tracker/shared';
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
