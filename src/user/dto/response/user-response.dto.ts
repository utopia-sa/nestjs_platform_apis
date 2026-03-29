import { ApiProperty } from '@nestjs/swagger';
import { RoleEnum } from '../../role.enum';

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  identifier: string;

  @ApiProperty()
  email: string | null;

  @ApiProperty()
  phone: string | null;

  @ApiProperty({ required: false })
  name?: string;

  @ApiProperty({ enum: RoleEnum })
  role: RoleEnum;

  @ApiProperty()
  platform: string;

  @ApiProperty()
  isProfileCompleted: boolean;
}
