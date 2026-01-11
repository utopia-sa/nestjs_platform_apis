import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { RoleEnum } from '../role.enum';

export class PendingAdminDto {
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @IsEnum(UserIdentifierTypeEnum)
  @IsOptional()
  type?: UserIdentifierTypeEnum = UserIdentifierTypeEnum.Email;

  @IsEnum(RoleEnum)
  @IsOptional()
  role?: RoleEnum = RoleEnum.ADMIN;

  @IsOptional()
  isInvited?: boolean = true;

  // @IsOptional()
  @IsString()
  @IsNotEmpty()
  inviteToken: string;
}
