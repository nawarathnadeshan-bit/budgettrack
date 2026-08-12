import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BudgetLimit, BudgetLimitDocument } from './schemas/budget-limit.schema';
import { Transaction, TransactionDocument } from '../transactions/schemas/transaction.schema';
import { Account, AccountDocument } from '../accounts/schemas/account.schema';
import { BudgetSummary, CategorySummary } from '@budget-tracker/shared';
import { CreateBudgetLimitDto } from './dto/budget-limit.dto';

@Injectable()
export class BudgetService {
  constructor(
    @InjectModel(BudgetLimit.name) private budgetLimitModel: Model<BudgetLimitDocument>,
    @InjectModel(Transaction.name) private transactionModel: Model<TransactionDocument>,
    @InjectModel(Account.name) private accountModel: Model<AccountDocument>,
  ) {}

  async setBudgetLimit(dto: CreateBudgetLimitDto): Promise<BudgetLimit> {
    const existing = await this.budgetLimitModel.findOne({ category: dto.category, month: dto.month });
    if (existing) {
      existing.amount = dto.amount;
      return existing.save();
    }
    const newLimit = new this.budgetLimitModel(dto);
    return newLimit.save();
  }

  async getBudgetSummary(month: string): Promise<BudgetSummary> {
    const limits = await this.budgetLimitModel.find({ month });
    
    const transactions = await this.transactionModel.find({
      date: { $regex: `^${month}` }
    });

    const accounts = await this.accountModel.find();
    const netWorth = accounts.reduce((sum, acc) => sum + acc.balance, 0);

    let totalPlannedExpenses = 0;
    let totalSpent = 0;
    let totalIncome = 0;
    const categoryMap = new Map<string, CategorySummary>();

    for (const limit of limits) {
      totalPlannedExpenses += limit.amount;
      categoryMap.set(limit.category, {
        category: limit.category,
        limit: limit.amount,
        spentAmount: 0,
        remainingAmount: limit.amount
      });
    }

    for (const tx of transactions) {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
      } else {
        totalSpent += tx.amount;
        if (categoryMap.has(tx.category)) {
          const cat = categoryMap.get(tx.category)!;
          cat.spentAmount += tx.amount;
          cat.remainingAmount = cat.limit - cat.spentAmount;
        } else {
          categoryMap.set(tx.category, {
            category: tx.category,
            limit: 0,
            spentAmount: tx.amount,
            remainingAmount: -tx.amount
          });
        }
      }
    }

    return {
      month,
      totalIncome,
      totalPlannedExpenses,
      totalSpent,
      netCashFlow: totalIncome - totalSpent,
      categories: Array.from(categoryMap.values()),
      accounts: accounts.map(a => ({
        id: a._id.toString(),
        name: a.name,
        type: a.type as 'checking' | 'savings' | 'credit' | 'cash',
        balance: a.balance
      })),
      netWorth
    };
  }
}
