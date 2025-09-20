import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, MaxLength, MinLength, IsString } from 'class-validator';

export class joinGroupDTO {
  @IsString()
  @MaxLength(6)
  @MinLength(6)
  @IsNotEmpty()
  @ApiProperty({ example: 'ASI287' })
  group_hash_key: string;
}
