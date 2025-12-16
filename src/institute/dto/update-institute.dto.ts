// ... existing imports ...
import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ValidateNested, IsOptional, IsArray } from 'class-validator';

import { UpdateInstituteBranchDto } from '../../institute-branch/dto/update-institute-branch.dto';
import { CreateInstituteDto } from './create-institute.dto';

// ... existing code ...
export class UpdateInstituteDto extends PartialType(
  OmitType(CreateInstituteDto, ['branches'] as const),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateInstituteBranchDto)
  @ApiPropertyOptional({
    type: () => UpdateInstituteBranchDto,
    isArray: true,
    description:
      'List of branches belonging to the institute, each optionally with an id for updates.',
  })
  branches?: UpdateInstituteBranchDto[];
}
