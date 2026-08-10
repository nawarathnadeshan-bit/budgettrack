import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import InsightsIcon from '@mui/icons-material/Insights';
import { AIInsights, Transaction } from '@budget-tracker/shared';
import { fetchAIInsights, fetchTransactions } from '@/lib/api';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

function TransactionList({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <Typography color="text.secondary" sx={{ py: 2 }}>
        No transactions yet. Add some via the API to see them here.
      </Typography>
    );
  }

  return (
    <List disablePadding>
      {transactions.map((transaction, index) => (
        <Box key={transaction.id ?? index}>
          <ListItem sx={{ px: 0 }}>
            <ListItemText
              primary={transaction.description}
              secondary={`${transaction.category} · ${transaction.date}`}
            />
            <Chip
              label={formatCurrency(transaction.amount)}
              color={transaction.type === 'income' ? 'success' : 'error'}
              size="small"
              variant="outlined"
            />
          </ListItem>
          {index < transactions.length - 1 && <Divider />}
        </Box>
      ))}
    </List>
  );
}

function AIInsightsCard({ insights }: { insights: AIInsights }) {
  return (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <InsightsIcon color="primary" />
          <Typography variant="h6">AI Budget Insights</Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Predicted Spending
            </Typography>
            <Typography variant="h6">
              {formatCurrency(insights.predictedSpending)}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Recommended Budget
            </Typography>
            <Typography variant="h6">
              {formatCurrency(insights.recommendedBudget)}
            </Typography>
          </Box>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Confidence
            </Typography>
            <Typography variant="h6">
              {(insights.confidence * 100).toFixed(0)}%
            </Typography>
          </Box>
        </Box>

        <List dense disablePadding>
          {insights.insights.map((insight, index) => (
            <ListItem key={index} sx={{ px: 0 }}>
              <ListItemText primary={insight} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}

export default async function DashboardPage() {
  let transactions: Transaction[] = [];
  let transactionsError: string | null = null;
  let insights: AIInsights | null = null;
  let insightsError: string | null = null;

  try {
    transactions = await fetchTransactions();
  } catch (error) {
    transactionsError =
      error instanceof Error ? error.message : 'Failed to load transactions';
  }

  try {
    insights = await fetchAIInsights();
  } catch (error) {
    insightsError =
      error instanceof Error ? error.message : 'Failed to load AI insights';
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Budget Tracker
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Dashboard — view your transactions and AI-powered budget insights.
      </Typography>

      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Recent Transactions
          </Typography>
          {transactionsError ? (
            <Typography color="error">{transactionsError}</Typography>
          ) : (
            <TransactionList transactions={transactions} />
          )}
        </CardContent>
      </Card>

      {insightsError ? (
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography color="error">{insightsError}</Typography>
          </CardContent>
        </Card>
      ) : insights ? (
        <AIInsightsCard insights={insights} />
      ) : null}
    </Container>
  );
}
