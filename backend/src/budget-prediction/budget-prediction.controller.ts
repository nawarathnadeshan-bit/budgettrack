import { Controller, Get } from '@nestjs/common';
import { BudgetPredictionService } from './budget-prediction.service';

@Controller('api/prediction')
export class BudgetPredictionController {
  constructor(
    private readonly budgetPredictionService: BudgetPredictionService,
  ) {}

  @Get()
  getPrediction() {
    return this.budgetPredictionService.getPrediction();
  }
}
