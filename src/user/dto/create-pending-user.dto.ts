import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';
import { RoleEnum } from '../role.enum';

export class PendingUserDto {
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @IsEnum(UserIdentifierTypeEnum)
  type: UserIdentifierTypeEnum;

  @IsEnum(RoleEnum)
  role: RoleEnum;
}
