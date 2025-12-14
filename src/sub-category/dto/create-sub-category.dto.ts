import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateSubCategoryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'intensive course',
    description: 'Name of the service',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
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

  @IsNotEmpty()
  @ApiProperty({
    example: true,
    description:
      'visibility of the institute (whether it should be publicly shown)',
    default: false,
    type: Boolean,
  })
  visibility: boolean;

  @IsNotEmpty()
  @IsUUID()
  @ApiProperty({
    example: 'a1b2c3d4-e5f6-7g8h-9i0j-k1l2m3n4o5p6',
    description: 'UUID of the category',
  })
  categoryId: string;
}
