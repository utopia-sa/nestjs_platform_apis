import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import { CreatePackageDto } from './create-package.dto';
import { UpdatePackageCourseFeeDto } from './update-package-course-fee.dto';
import { Type } from 'class-transformer';
import { IsArray, IsOptional, ValidateNested } from 'class-validator';

export class UpdatePackageDto extends PartialType(
  OmitType(CreatePackageDto, ['packageCourseFees'] as const),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdatePackageCourseFeeDto)
  @ApiPropertyOptional({
    type: () => UpdatePackageCourseFeeDto,
    isArray: true,
    description:
      'List of fees belonging to the course, each optionally with an id for updates or without to create.',
  })
  packageCourseFees?: UpdatePackageCourseFeeDto[];
}
