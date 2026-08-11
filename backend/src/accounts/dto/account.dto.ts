import { IsString, IsNumber, IsNotEmpty, IsEnum } from 'class-validator';

export class CreateAccountDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsEnum(['checking', 'savings', 'credit', 'cash'])
  @IsNotEmpty()
  type!: 'checking' | 'savings' | 'credit' | 'cash';

  @IsNumber()
  @IsNotEmpty()
  initialBalance!: number;
}
