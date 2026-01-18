import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

export class VisibilityQueryDto {
  @ApiPropertyOptional({
    name: 'visibility',
    description: 'Show only visible items',
    type: Boolean,
    required: false,
  })
  @IsOptional()
  @Type(() => Boolean)
  @IsBoolean()
  visibility?: boolean;
}
