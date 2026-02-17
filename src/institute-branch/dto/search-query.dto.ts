import {
  IsString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../utils/dto/common-dtos/query/pagination-query.dto';

export class searchQueryParamDto extends PaginationQueryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  destinationId: string;

  @IsInt()
  @Type(() => Number)
  @IsNotEmpty()
  @ApiProperty()
  durationPeriod: number;

  // @IsString()
  // @IsNotEmpty()
  @IsOptional()
  @ApiPropertyOptional()
  age?: string;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'The starting Date',
    type: String,
    name: 'startingDate',
  })
  startingDate?: string;
}
