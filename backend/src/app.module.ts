import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionsModule } from './transactions/transactions.module';
import { BudgetPredictionModule } from './budget-prediction/budget-prediction.module';
import { BudgetModule } from './budget/budget.module';
import { AccountsModule } from './accounts/accounts.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri:
          configService.get<string>('MONGODB_URI') ??
          'mongodb://localhost:27017/budget-tracker',
      }),
      inject: [ConfigService],
    }),
    TransactionsModule,
    BudgetPredictionModule,
    BudgetModule,
    AccountsModule,
  ],
})
export class AppModule {}
