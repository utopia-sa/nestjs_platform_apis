import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';

export class RegisterPasswordDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({
    example: 'strongPassword123',
    description: 'Password (6-20 characters)',
  })
  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;
}
