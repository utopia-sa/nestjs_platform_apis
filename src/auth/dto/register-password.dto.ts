import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, Length } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';

export class RegisterInfoDto {
  @ApiProperty({
    example: 'john Wenger',
    description: 'User Name',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'john@example.com',
    description: 'Valid email address',
  })
  // @IsEmailOrPhone()
  @IsOptional()
  email?: string;

  @ApiProperty({
    example: '+2011547373789',
    description: 'Valid phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  phone: string;

  @ApiProperty({
    example: 'strongPassword123',
    description: 'Password (6-20 characters)',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;
}
