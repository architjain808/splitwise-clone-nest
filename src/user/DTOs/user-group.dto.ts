import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  MaxLength,
  MinLength,
} from 'class-validator';

export class AllUserGroupsDto {
  @IsNotEmpty()
  @ApiProperty({ example: 1 })
  user_id: number;
}
