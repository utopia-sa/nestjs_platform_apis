import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';
import { CreateCourseFeeDto } from './create-course-fee.dto';

// import { CreateInstituteBranchDto } from './create-institute-branch.dto';

export class UpdateCourseFeeDto extends PartialType(CreateCourseFeeDto) {
  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'branch uuid',
  })
  id?: string;
}
