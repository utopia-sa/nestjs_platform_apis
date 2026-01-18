import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class PaginationQueryDto {
  @ApiPropertyOptional({
    description: 'The number of items to return',
    type: Number,
    default: 10,
    name: 'limit',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit: number = 10;

  @ApiPropertyOptional({
    description: 'The starting offset',
    type: Number,
    default: 1,
    name: 'offset',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  offset: number = 1;
}
