import { ApiProperty } from '@nestjs/swagger';
import { ProfileStatusEnum } from '../../profile-status.enum';

export class AgentProfileUpdateDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  companyName: string;

  @ApiProperty()
  clientName: string;

  @ApiProperty()
  country: string;

  @ApiProperty()
  city: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  status: ProfileStatusEnum;
}
