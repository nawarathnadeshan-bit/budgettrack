import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { TransactionType } from '@budget-tracker/shared';

export type TransactionDocument = HydratedDocument<Transaction>;

@Schema({ timestamps: true })
export class Transaction {
  @Prop({ required: false })
  accountId?: string;

  @Prop({ required: true })
  amount!: number;

  @Prop({ required: true })
  description!: string;

  @Prop({ required: true })
  category!: string;

  @Prop({ required: true, enum: ['income', 'expense'] })
  type!: TransactionType;

  @Prop({ required: true })
  date!: string;
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
