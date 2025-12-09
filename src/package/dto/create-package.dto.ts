import {
  IsString,
  IsOptional,
  IsBoolean,
  IsArray,
  ValidateNested,
  IsNotEmpty,
  IsUUID,
  IsNumber,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreatePackageDuration } from './create-package-duration.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePackageDto {
  @ApiProperty({
    example: 'Premium Package',
    description: 'The name of the package.',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiPropertyOptional({
    example: 'باقة مميزة',
    description: 'The Arabic name of the package.',
  })
  @IsString()
  @IsOptional()
  nameAr?: string;

  @ApiPropertyOptional({
    example: 'Full access to gym and pool.',
    description: 'Description of the package.',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: 'دخول كامل لصالة الألعاب الرياضية والمسبح.',
    description: 'Arabic description.',
  })
  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @ApiProperty({
    example: 'https://example.com/image.jpg',
    description: 'Image URL for the package.',
  })
  @IsString()
  @IsNotEmpty()
  imgUrl: string;

  @ApiProperty({ example: 99.99, description: 'Price of the package.' })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({
    example: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
    description: 'UUID of the currency.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  currencyId: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Whether the package is visible.',
  })
  @IsBoolean()
  @IsOptional()
  visibility?: boolean;

  @ApiProperty({
    example: 'a18c9bc2-4b97-4f14-9af5-4db3f43c3def',
    description: 'UUID of the related service.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  serviceId: string;

  @ApiProperty({
    example: 'abcdf121-fda7-489d-8f11-534fb0bee8c9',
    description: 'UUID of the institute branch.',
  })
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  instituteBranchId: string;

  @ApiProperty({
    type: [CreatePackageDuration],
    description: 'List of package durations.',
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePackageDuration)
  packageDurations: CreatePackageDuration[];
}
