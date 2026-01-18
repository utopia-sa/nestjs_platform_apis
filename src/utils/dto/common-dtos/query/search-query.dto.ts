import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class SearchQueryDto {
  @ApiPropertyOptional({
    name: 'searchString',
    description: 'Search term',
    type: String,
    required: false,
  })
  @IsOptional()
  @IsString()
  searchString?: string;
}
