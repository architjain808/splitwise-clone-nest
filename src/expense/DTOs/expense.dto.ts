import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class ExpenseDto {
  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ example: 1 })
  group_id: number;

  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ example: 1 })
  paid_by: number;

  @IsNotEmpty()
  @IsInt({ each: true })
  @ApiProperty({ example: 1 })
  owe_by: number[];

  @IsNotEmpty()
  @IsInt()
  @ApiProperty({ example: 100 })
  amount: number;
}
