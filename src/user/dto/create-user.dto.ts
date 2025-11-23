import { IsNotEmpty, IsString, Length } from 'class-validator';
import { UserIdentifierTypeEnum } from '../user-identifier-type.enum';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  identifier: string;

  @IsNotEmpty()
  type: UserIdentifierTypeEnum;

  @IsString()
  @IsNotEmpty()
  @Length(6, 20)
  password: string;
}
