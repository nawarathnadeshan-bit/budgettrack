import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BudgetController } from './budget.controller';
import { BudgetService } from './budget.service';
import { BudgetLimit, BudgetLimitSchema } from './schemas/budget-limit.schema';
import { Transaction, TransactionSchema } from '../transactions/schemas/transaction.schema';
import { Account, AccountSchema } from '../accounts/schemas/account.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: BudgetLimit.name, schema: BudgetLimitSchema },
      { name: Transaction.name, schema: TransactionSchema },
      { name: Account.name, schema: AccountSchema }
    ])
  ],
  controllers: [BudgetController],
  providers: [BudgetService],
})
export class BudgetModule {}
