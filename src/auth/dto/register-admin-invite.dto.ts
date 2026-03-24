import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';

export class RegisterAdminIdentifierDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

}
