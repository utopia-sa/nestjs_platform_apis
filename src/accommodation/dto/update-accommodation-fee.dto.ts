import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

import { CreateAccommodationFeeDto } from './create-accommodation-fee.dto';

// import { CreateInstituteBranchDto } from './create-institute-branch.dto';

export class UpdateAccommodationFeeDto extends CreateAccommodationFeeDto {
  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'branch uuid',
  })
  id?: string;
}
