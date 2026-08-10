import { Module } from '@nestjs/common';
import { BudgetPredictionController } from './budget-prediction.controller';
import { BudgetPredictionService } from './budget-prediction.service';

@Module({
  controllers: [BudgetPredictionController],
  providers: [BudgetPredictionService],
})
export class BudgetPredictionModule {}
