import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { BudgetService } from './budget.service';
import { CreateBudgetLimitDto } from './dto/budget-limit.dto';

@Controller('api/budget')
export class BudgetController {
  constructor(private readonly budgetService: BudgetService) {}

  @Post('limit')
  setLimit(@Body() dto: CreateBudgetLimitDto) {
    return this.budgetService.setBudgetLimit(dto);
  }

  @Get('summary')
  getSummary(@Query('month') month: string) {
    if (!month) {
      const now = new Date();
      month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    }
    return this.budgetService.getBudgetSummary(month);
  }
}
