import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';
import { UserIdentifierTypeEnum } from 'src/user/user-identifier-type.enum';

export class ResetIdentifierDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'john_doe@example.com',
    description: 'username of the user',
  })
  identifier: string;

  @ApiProperty({
    enum: UserIdentifierTypeEnum,
    example: UserIdentifierTypeEnum.Email,
    description: 'Type of the identifier, either email or phone',
  })
  @IsNotEmpty()
  type: UserIdentifierTypeEnum;
}
