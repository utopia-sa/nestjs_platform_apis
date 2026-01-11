import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { RoleEnum } from 'src/user/role.enum';
import { UserIdentifierTypeEnum } from 'src/user/user-identifier-type.enum';
import { IsEmailOrPhone } from 'src/utils/decorator/email-or-phone.decorator';

export class RegisterAdminIdentifierDto {
  @ApiProperty({
    example: 'john@example.com or +2011547373789',
    description: 'Valid email address or phone number',
  })
  @IsEmailOrPhone()
  @IsNotEmpty()
  identifier: string;

  // @ApiProperty({
  //   enum: UserIdentifierTypeEnum,
  //   example: UserIdentifierTypeEnum.Email,
  //   description: 'Type of the identifier, either email or phone',
  // })
  // @IsNotEmpty()
  // type: UserIdentifierTypeEnum;

  // @ApiProperty({
  //   enum: RoleEnum,
  //   example: RoleEnum.USER,
  //   description: 'Type of User',
  // })
  // @IsOptional()
  // role?: RoleEnum = RoleEnum.USER;
}
