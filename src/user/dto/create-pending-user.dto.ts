import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';

export class PendingUserDto {
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @IsEnum(UserIdentifierTypeEnum)
  type: UserIdentifierTypeEnum;
}
