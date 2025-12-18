// ... existing imports ...
import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ValidateNested, IsOptional, IsArray } from 'class-validator';

import { CreateCourseDto } from './create-course.dto';
import { UpdateCourseFeeDto } from './update-course-fee.dto';

export class UpdateInstituteDto extends PartialType(
  OmitType(CreateCourseDto, ['fees'] as const),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateCourseFeeDto)
  @ApiPropertyOptional({
    type: () => UpdateCourseFeeDto,
    isArray: true,
    description:
      'List of fees belonging to the course, each optionally with an id for updates or without to create.',
  })
  fees?: UpdateCourseFeeDto[];
}
