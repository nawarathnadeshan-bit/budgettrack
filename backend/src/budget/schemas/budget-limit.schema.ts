import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BudgetLimitDocument = HydratedDocument<BudgetLimit>;

@Schema({ timestamps: true })
export class BudgetLimit {
  @Prop({ required: true })
  category!: string;

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  month!: string; // e.g., "YYYY-MM"
}

export const BudgetLimitSchema = SchemaFactory.createForClass(BudgetLimit);
