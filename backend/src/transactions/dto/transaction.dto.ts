import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { TransactionType } from '@budget-tracker/shared';

export class CreateTransactionDto {
  @IsOptional()
  @IsString()
  accountId?: string;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsString()
  @IsNotEmpty()
  category!: string;

  @IsEnum(['income', 'expense'])
  type!: TransactionType;

  @IsString()
  @IsNotEmpty()
  date!: string;
}

export class UpdateTransactionDto {
  @IsOptional()
  @IsString()
  accountId?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  amount?: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  description?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  category?: string;

  @IsOptional()
  @IsEnum(['income', 'expense'])
  type?: TransactionType;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  date?: string;
}
