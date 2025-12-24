// ... existing imports ...
import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ValidateNested, IsOptional, IsArray } from 'class-validator';
import { CreateAccommodationDto } from './create-accommodation.dto';
import { UpdateAccommodationFeeDto } from './update-accommodation-fee.dto';

export class UpdateAccommodationDto extends PartialType(
  OmitType(CreateAccommodationDto, ['fees'] as const),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateAccommodationFeeDto)
  @ApiPropertyOptional({
    type: () => UpdateAccommodationFeeDto,
    isArray: true,
    description:
      'List of fees belonging to the course, each optionally with an id for updates or without to create.',
  })
  fees?: UpdateAccommodationFeeDto[];
}
