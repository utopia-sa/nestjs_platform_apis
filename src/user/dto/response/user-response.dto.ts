import { ApiProperty } from '@nestjs/swagger';
import { RoleEnum } from '../../role.enum';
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
    enum: RoleEnum,
  })
  role: RoleEnum;

  @ApiProperty()
  platform: string;

  @ApiProperty({ required: false })
  b2bProfileStatus: ProfileStatusEnum | null;

  @ApiProperty({ required: false })
  rejectionResponse: string | null;
}
