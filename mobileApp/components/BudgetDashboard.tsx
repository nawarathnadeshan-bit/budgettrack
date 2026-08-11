import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { BudgetSummary } from '@budget-tracker/shared';
import { setBudgetLimit } from '../lib/api';

export default function BudgetDashboard({ summary, onRefresh }: { summary: BudgetSummary | null, onRefresh: () => void }) {
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSetLimit = async () => {
    if (!category || !amount) return;
    setLoading(true);
    try {
      const now = new Date();
      const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      await setBudgetLimit(category, parseFloat(amount), month);
      setCategory('');
      setAmount('');
      onRefresh();
    } catch (error) {
      console.error(error);
      alert('Failed to set budget limit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Budget Setup</Text>
        <View style={styles.formRow}>
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Category"
            value={category}
            onChangeText={setCategory}
          />
          <TextInput
            style={[styles.input, { width: 80 }]}
            placeholder="Limit $"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
          <TouchableOpacity style={styles.button} onPress={handleSetLimit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Set</Text>}
          </TouchableOpacity>
        </View>
      </View>

      {summary && (
        <View style={styles.card}>
          <Text style={styles.title}>Financial Overview</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Net Worth</Text>
              <Text style={styles.summaryValue}>${summary.netWorth.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Income</Text>
              <Text style={[styles.summaryValue, { color: '#2e7d32' }]}>${summary.totalIncome.toFixed(2)}</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Expenses</Text>
              <Text style={[styles.summaryValue, { color: '#d32f2f' }]}>
                ${summary.totalSpent.toFixed(2)}
              </Text>
            </View>
          </View>

          <Text style={[styles.title, { marginTop: 16 }]}>Accounts</Text>
          {summary.accounts.length === 0 ? (
            <Text style={styles.emptyText}>No accounts added yet.</Text>
          ) : (
            summary.accounts.map(acc => (
              <View key={acc.id} style={styles.accountRow}>
                <View>
                  <Text style={styles.accountName}>{acc.name}</Text>
                  <Text style={styles.accountType}>{acc.type}</Text>
                </View>
                <Text style={styles.accountBalance}>${acc.balance.toFixed(2)}</Text>
              </View>
            ))
          )}

          <Text style={[styles.title, { marginTop: 24 }]}>Budget Categories</Text>
          {summary.categories.map((cat) => {
            const overBudget = cat.spentAmount > cat.limit;
            const progress = cat.limit > 0 ? Math.min((cat.spentAmount / cat.limit) * 100, 100) : 100;
            
            return (
              <View key={cat.category} style={styles.categoryRow}>
                <View style={styles.categoryHeader}>
                  <Text style={styles.categoryName}>{cat.category}</Text>
                  <Text style={[styles.categoryAmounts, { color: overBudget ? '#d32f2f' : '#666' }]}>
                    ${cat.spentAmount.toFixed(2)} / ${cat.limit.toFixed(2)}
                  </Text>
                </View>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${progress}%`, backgroundColor: overBudget ? '#d32f2f' : '#1976d2' }]} />
                </View>
              </View>
            );
          })}
          {summary.categories.length === 0 && (
            <Text style={styles.emptyText}>No budget limits set for this month.</Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1a1a1a',
  },
  formRow: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
  },
  button: {
    backgroundColor: '#1976d2',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  categoryRow: {
    marginBottom: 12,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 14,
    color: '#1a1a1a',
  },
  categoryAmounts: {
    fontSize: 14,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#eee',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  emptyText: {
    color: '#666',
    fontStyle: 'italic',
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  accountName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  accountType: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
  },
  accountBalance: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
  },
});
