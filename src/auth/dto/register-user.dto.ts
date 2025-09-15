import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  IsString,
  Length,
} from 'class-validator';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'john_doe',
    description: 'Unique username for the user',
  })
  username: string;
  @ApiProperty({
    example: 'strongPassword123',
    description: 'Password (6-20 characters)',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'Valid email address',
  })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({
    example: '+1234567890',
    description: 'Valid mobile phone number',
  })
  @IsPhoneNumber()
  @IsNotEmpty()
  mobile: string;
}
