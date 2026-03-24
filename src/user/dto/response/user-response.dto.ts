import { ApiProperty } from '@nestjs/swagger';
import { RoleEnum } from '../../role.enum';

export class UserResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  phone: string;

  @ApiProperty({ required: false })
  name?: string;

  @ApiProperty({ enum: RoleEnum })
  role: RoleEnum;

  @ApiProperty({ type: [String] })
  platforms: string[] = [];
}
