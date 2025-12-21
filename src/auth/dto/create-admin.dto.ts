import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { IsEmailOrPhone } from '../../utils/decorator/email-or-phone.decorator';
import { UserIdentifierTypeEnum } from 'src/user/user-identifier-type.enum';

export class RegisterAdminIdentifierDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

  @ApiProperty({
    enum: UserIdentifierTypeEnum,
    example: UserIdentifierTypeEnum.Email,
    description: 'Type of the identifier, either email or phone',
  })
  @IsNotEmpty()
  type: UserIdentifierTypeEnum;
}
