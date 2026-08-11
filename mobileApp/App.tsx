import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { AIInsights, Transaction, BudgetSummary } from '@budget-tracker/shared';
import { fetchAIInsights, fetchTransactions, fetchBudgetSummary } from './lib/api';
import BudgetDashboard from './components/BudgetDashboard';
import TransactionForm from './components/TransactionForm';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export default function HomeScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [insights, setInsights] = useState<AIInsights | null>(null);
  const [budgetSummary, setBudgetSummary] = useState<BudgetSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setError(null);
      const [txns, aiData, summary] = await Promise.all([
        fetchTransactions(),
        fetchAIInsights(),
        fetchBudgetSummary(),
      ]);
      setTransactions(txns);
      setInsights(aiData);
      setBudgetSummary(summary);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text style={styles.loadingText}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text style={styles.title}>Budget Tracker</Text>
        <Text style={styles.subtitle}>Your financial overview</Text>

        {error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        <BudgetDashboard summary={budgetSummary} onRefresh={loadData} />
        <TransactionForm onRefresh={loadData} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Transactions</Text>
          {transactions.length === 0 ? (
            <Text style={styles.emptyText}>
              No transactions yet. Add some via the API to see them here.
            </Text>
          ) : (
            <FlatList
              data={transactions}
              keyExtractor={(item, index) => item.id ?? String(index)}
              scrollEnabled={false}
              renderItem={({ item }) => (
                <View style={styles.transactionItem}>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionDesc}>
                      {item.description}
                    </Text>
                    <Text style={styles.transactionMeta}>
                      {item.category} · {item.date}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.transactionAmount,
                      item.type === 'income'
                        ? styles.incomeAmount
                        : styles.expenseAmount,
                    ]}
                  >
                    {formatCurrency(item.amount)}
                  </Text>
                </View>
              )}
            />
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Prediction Insights</Text>
          {insights ? (
            <View style={styles.insightsCard}>
              <View style={styles.insightsRow}>
                <View style={styles.insightMetric}>
                  <Text style={styles.metricLabel}>Predicted</Text>
                  <Text style={styles.metricValue}>
                    {formatCurrency(insights.predictedSpending)}
                  </Text>
                </View>
                <View style={styles.insightMetric}>
                  <Text style={styles.metricLabel}>Budget</Text>
                  <Text style={styles.metricValue}>
                    {formatCurrency(insights.recommendedBudget)}
                  </Text>
                </View>
                <View style={styles.insightMetric}>
                  <Text style={styles.metricLabel}>Confidence</Text>
                  <Text style={styles.metricValue}>
                    {(insights.confidence * 100).toFixed(0)}%
                  </Text>
                </View>
              </View>
              {insights.insights.map((insight, index) => (
                <Text key={index} style={styles.insightText}>
                  • {insight}
                </Text>
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No insights available.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 12,
    color: '#666',
  },
  scrollContent: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  errorBox: {
    backgroundColor: '#fdecea',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  errorText: {
    color: '#d32f2f',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#333',
  },
  emptyText: {
    color: '#888',
    fontStyle: 'italic',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  transactionInfo: {
    flex: 1,
    marginRight: 12,
  },
  transactionDesc: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  transactionMeta: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  incomeAmount: {
    color: '#2e7d32',
  },
  expenseAmount: {
    color: '#d32f2f',
  },
  insightsCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  insightsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  insightMetric: {
    flex: 1,
  },
  metricLabel: {
    fontSize: 12,
    color: '#888',
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
    marginTop: 2,
  },
  insightText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 6,
    lineHeight: 20,
  },
});
