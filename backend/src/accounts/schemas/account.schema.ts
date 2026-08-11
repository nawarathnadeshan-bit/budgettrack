import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type AccountDocument = HydratedDocument<Account>;

@Schema({ timestamps: true })
export class Account {
  @Prop({ required: true })
  name!: string;

  @Prop({ required: true, enum: ['checking', 'savings', 'credit', 'cash'] })
  type!: string;

  @Prop({ required: true, default: 0 })
  balance!: number;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
