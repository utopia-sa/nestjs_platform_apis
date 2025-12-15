import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
} from 'class-validator';

export class CreateSubCategoryDto {
  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @Matches(/^[\w\s-]+$/, {
    message:
      'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  })
  @ApiProperty({
    example: 'intensive course',
    description: 'Name of the service',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim())
  @Matches(/^[\w\s-]+$/, {
    message:
      'Category name can only contain letters, numbers, spaces, dashes, and underscores.',
  })
  @ApiProperty({
    example: 'دورة مكثفة',
    description: 'Name of the service in arabic',
  })
  nameAr: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example:
      'A comprehensive course designed to provide in-depth knowledge and skills in a specific subject area over a short period of time.',
    description: 'Description of the service',
  })
  description?: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example:
      'دورة شاملة مصممة لتوفير معرفة ومهارات متعمقة في مجال موضوع معين خلال فترة زمنية قصيرة.',
    description: 'Description of the service in arabic',
  })
  descriptionAr?: string;

  @IsOptional()
  @ApiProperty({
    example: true,
    description:
      'visibility of the institute (whether it should be publicly shown)',
    default: true,
    type: Boolean,
  })
  visibility?: boolean = true;

  @IsNotEmpty()
  @IsUUID()
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    description: 'UUID of the category',
  })
  categoryId: string;
}
