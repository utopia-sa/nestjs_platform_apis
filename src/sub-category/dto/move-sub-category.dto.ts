import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsUUID } from 'class-validator';

export class MoveSubCategoryDto {
  @IsUUID()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'sub category uuid',
  })
  subCategoryId: string;

  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'sub category uuid',
  })
  beforeId?: string; // ID of the image BEFORE the move, can be null

  @IsUUID()
  @IsOptional()
  @ApiProperty({
    example: '529693fb-2d5f-456c-b47c-7499af72812b',
    description: 'sub category uuid',
  })
  afterId?: string; // ID of the image AFTER the move, can be null
}
