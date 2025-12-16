import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

import { CreateInstituteBranchDto } from './create-institute-branch.dto';

export class UpdateInstituteBranchDto extends PartialType(
  CreateInstituteBranchDto,
) {
  @IsUUID()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'branch uuid',
  })
  id: string;
}
