import { IsString, IsNumber, IsNotEmpty } from 'class-validator';

export class CreateBudgetLimitDto {
  @IsString()
  @IsNotEmpty()
  category!: string;

  @IsNumber()
  @IsNotEmpty()
  amount!: number;

  @IsString()
  @IsNotEmpty()
  month!: string;
}
