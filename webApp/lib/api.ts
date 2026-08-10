import { AIInsights, Transaction } from '@budget-tracker/shared';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

function formatFetchError(error: unknown, endpoint: string): string {
  if (error instanceof Error) {
    if (error.message === 'fetch failed' || error.cause) {
      return `Cannot reach backend at ${API_URL}${endpoint}. Ensure the backend is running (npm run dev -w backend) and MongoDB is available.`;
    }
    return error.message;
  }
  return 'Failed to load data';
}

export async function fetchTransactions(): Promise<Transaction[]> {
  try {
    const response = await fetch(`${API_URL}/api/transactions`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch transactions: ${response.statusText}`);
    }

    return response.json() as Promise<Transaction[]>;
  } catch (error) {
    throw new Error(formatFetchError(error, '/api/transactions'));
  }
}

export async function fetchAIInsights(): Promise<AIInsights> {
  try {
    const response = await fetch(`${API_URL}/api/prediction`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch AI insights: ${response.statusText}`);
    }

    return response.json() as Promise<AIInsights>;
  } catch (error) {
    throw new Error(formatFetchError(error, '/api/prediction'));
  }
}
