import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class LoginUserDto {
  @IsEmail()
  @MaxLength(50)
  @MinLength(3)
  @IsNotEmpty()
  @ApiProperty({ example: 'asd@asd.asd' })
  user_email: string;

  @IsString()
  @MaxLength(50)
  @MinLength(6)
  @IsNotEmpty()
  @ApiProperty({ example: 'Pass@123' })
  user_password: string;
}
