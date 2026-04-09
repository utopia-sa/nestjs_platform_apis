import { ApiProperty } from '@nestjs/swagger';
import { B2C_ROLES, B2B_ROLES, DASHBOARD_ROLES } from '../../role.enum';
import { ProfileStatusEnum } from 'src/profile/b2b/profile-status.enum';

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

  @ApiProperty({
    enum: [
      ...Object.values(B2C_ROLES),
      ...Object.values(B2B_ROLES),
      ...Object.values(DASHBOARD_ROLES),
    ],
  })
  role: B2C_ROLES | B2B_ROLES | DASHBOARD_ROLES;

  @ApiProperty()
  platform: string;

  @ApiProperty({ required: false })
  b2bProfileStatus: ProfileStatusEnum | null;
}
