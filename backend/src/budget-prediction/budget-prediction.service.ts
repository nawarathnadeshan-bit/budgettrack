import { Injectable } from '@nestjs/common';
import { AIInsights } from '@budget-tracker/shared';

@Injectable()
export class BudgetPredictionService {
  /**
   * Returns AI-generated budget insights.
   *
   * TODO: ML Model Integration
   * Replace this stub with actual ML model inference:
   * 1. Fetch historical transactions from TransactionsService
   * 2. Preprocess data (normalize amounts, encode categories)
   * 3. Call ML model (e.g., TensorFlow.js, ONNX runtime, or external API)
   * 4. Post-process predictions into AIInsights format
   *
   * Consider: time-series forecasting (Prophet, LSTM) or
   * regression models trained on spending patterns.
   */
  getPrediction(): AIInsights {
    return {
      predictedSpending: 2450.0,
      recommendedBudget: 3000.0,
      insights: [
        'Your dining expenses are 23% above average this month.',
        'Consider reducing subscription services — 5 active subscriptions detected.',
        'You are on track to save $550 this month based on current trends.',
      ],
      confidence: 0.82,
      generatedAt: new Date().toISOString(),
    };
  }
}
