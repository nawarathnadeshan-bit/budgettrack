'use client';

import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Grid from '@mui/material/Grid2';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import SavingsIcon from '@mui/icons-material/Savings';
import { BudgetSummary } from '@budget-tracker/shared';
import { setBudgetLimit } from '@/lib/api';
import { useRouter } from 'next/navigation';

function SummaryCard({ title, amount, icon, color }: { title: string, amount: number, icon: React.ReactNode, color: string }) {
  return (
    <Card sx={{ height: '100%', bgcolor: 'background.paper', borderRadius: 4 }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
        <Box sx={{ 
          bgcolor: `${color}22`, 
          color: color, 
          p: 1.5, 
          borderRadius: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {icon}
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            {title}
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            ${amount.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default function BudgetDashboard({ initialSummary }: { initialSummary: BudgetSummary | null }) {
  const router = useRouter();
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSetLimit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !amount) return;
    
    setLoading(true);
    try {
      const now = new Date();
      const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      await setBudgetLimit(category, parseFloat(amount), month);
      setCategory('');
      setAmount('');
      router.refresh();
    } catch (error) {
      console.error(error);
      alert('Failed to set budget limit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ mt: 3 }}>
      {initialSummary && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <SummaryCard 
              title="Net Worth" 
              amount={initialSummary.netWorth} 
              icon={<AccountBalanceWalletIcon fontSize="large" />} 
              color="#b388ff" 
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <SummaryCard 
              title="Monthly Income" 
              amount={initialSummary.totalIncome} 
              icon={<SavingsIcon fontSize="large" />} 
              color="#00e676" 
            />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <SummaryCard 
              title="Monthly Expenses" 
              amount={initialSummary.totalSpent} 
              icon={<TrendingDownIcon fontSize="large" />} 
              color="#ff5252" 
            />
          </Grid>
        </Grid>
      )}

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          {initialSummary && (
            <Card sx={{ borderRadius: 4, height: '100%' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                  Budget Categories
                </Typography>
                <Grid container spacing={4}>
                  {initialSummary.categories.map((cat) => {
                    const overBudget = cat.spentAmount > cat.limit;
                    const progress = cat.limit > 0 ? Math.min((cat.spentAmount / cat.limit) * 100, 100) : 100;
                    const color = overBudget ? '#ff5252' : '#b388ff';
                    
                    return (
                      <Grid size={{ xs: 6, sm: 4 }} key={cat.category}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                            <CircularProgress 
                              variant="determinate" 
                              value={100} 
                              size={80}
                              thickness={4}
                              sx={{ color: '#2d2d3a' }}
                            />
                            <CircularProgress 
                              variant="determinate" 
                              value={progress} 
                              size={80}
                              thickness={4}
                              sx={{ 
                                color: color,
                                position: 'absolute',
                                left: 0,
                                strokeLinecap: 'round'
                              }}
                            />
                            <Box
                              sx={{
                                top: 0,
                                left: 0,
                                bottom: 0,
                                right: 0,
                                position: 'absolute',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Typography variant="caption" component="div" color="text.secondary" sx={{ fontWeight: 700 }}>
                                {Math.round(progress)}%
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>{cat.category}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            ${cat.spentAmount.toFixed(0)} / ${cat.limit.toFixed(0)}
                          </Typography>
                        </Box>
                      </Grid>
                    );
                  })}
                  {initialSummary.categories.length === 0 && (
                    <Grid size={{ xs: 12 }}>
                      <Typography color="text.secondary">No budget limits set for this month.</Typography>
                    </Grid>
                  )}
                </Grid>
              </CardContent>
            </Card>
          )}
        </Grid>
        
        <Grid size={{ xs: 12, md: 4 }}>
          {initialSummary && (
            <Card sx={{ borderRadius: 4, height: '100%', mb: 3 }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                  Accounts
                </Typography>
                {initialSummary.accounts.length === 0 ? (
                  <Typography color="text.secondary">No accounts added yet.</Typography>
                ) : (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {initialSummary.accounts.map(acc => (
                      <Box key={acc.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Box>
                          <Typography variant="body1" sx={{ fontWeight: 600 }}>{acc.name}</Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>{acc.type}</Typography>
                        </Box>
                        <Typography variant="body1" sx={{ fontWeight: 700 }}>${acc.balance.toFixed(2)}</Typography>
                      </Box>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          )}

          <Card sx={{ borderRadius: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                Budget Setup
              </Typography>
              <Box component="form" onSubmit={handleSetLimit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  label="Category"
                  size="small"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  fullWidth
                />
                <TextField
                  label="Monthly Limit ($)"
                  type="number"
                  size="small"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  required
                  fullWidth
                />
                <Button type="submit" variant="contained" disabled={loading} fullWidth sx={{ mt: 1, py: 1.5 }}>
                  Set Limit
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
