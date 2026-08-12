import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid2';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import { Transaction, BudgetSummary } from '@budget-tracker/shared';
import { fetchTransactions, fetchBudgetSummary } from '@/lib/api';
import BudgetDashboard from './BudgetDashboard';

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
          <ListItem sx={{ px: 0, py: 2 }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: '#2d2d3a', color: '#8f8f9d' }}>
                <ReceiptLongIcon />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={<Typography sx={{ fontWeight: 600 }}>{transaction.description}</Typography>}
              secondary={
                <Typography variant="body2" color="text.secondary">
                  {transaction.category} · {transaction.date}
                </Typography>
              }
            />
            <Typography 
              variant="body1" 
              sx={{ 
                fontWeight: 700,
                color: transaction.type === 'income' ? '#00e676' : '#ffffff'
              }}
            >
              {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
            </Typography>
          </ListItem>
          {index < transactions.length - 1 && <Divider sx={{ borderColor: '#2d2d3a' }} />}
        </Box>
      ))}
    </List>
  );
}

export default async function DashboardPage() {
  let transactions: Transaction[] = [];
  let transactionsError: string | null = null;
  let budgetSummary: BudgetSummary | null = null;
  let budgetError: string | null = null;

  try {
    transactions = await fetchTransactions();
  } catch (error) {
    transactionsError =
      error instanceof Error ? error.message : 'Failed to load transactions';
  }

  try {
    budgetSummary = await fetchBudgetSummary();
  } catch (error) {
    budgetError =
      error instanceof Error ? error.message : 'Failed to load budget summary';
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
            Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Welcome back! Here&apos;s your financial overview.
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: '#b388ff' }}>U</Avatar>
      </Box>

      {budgetError ? (
        <Typography color="error">{budgetError}</Typography>
      ) : (
        <BudgetDashboard initialSummary={budgetSummary} />
      )}

      <Grid container spacing={3} sx={{ mt: 4 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ borderRadius: 4, height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6">
                  Recent Transactions
                </Typography>
                <Typography variant="body2" color="primary" sx={{ cursor: 'pointer' }}>
                  View All
                </Typography>
              </Box>
              {transactionsError ? (
                <Typography color="error">{transactionsError}</Typography>
              ) : (
                <TransactionList transactions={transactions} />
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
