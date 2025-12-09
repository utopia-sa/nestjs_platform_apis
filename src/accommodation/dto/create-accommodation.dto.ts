import {
  IsString,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAccommodationDto {
  @ApiProperty({
    example: 'Accommodation Name',
    description: 'The name of the accommodation in English.',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'اسم السكن',
    description: 'The name of the accommodation in Arabic.',
  })
  @IsString()
  @IsNotEmpty()
  nameAr: string;

  @ApiPropertyOptional({
    example: 'A nice description.',
    description: 'Description of the accommodation in English.',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: 'وصف جميل.',
    description: 'Description of the accommodation in Arabic.',
  })
  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @ApiPropertyOptional({
    example: 500,
    description: 'Weekly price for the accommodation.',
  })
  @IsNumber()
  @IsOptional()
  pricePerWeek?: number;

  @ApiProperty({
    example: 'uuid-currency',
    description: 'UUID of the currency.',
  })
  @IsUUID()
  @IsNotEmpty()
  currencyId: string;

  @ApiProperty({
    example: 'uuid-accommodation-type',
    description: 'UUID of the accommodation type.',
  })
  @IsUUID()
  @IsNotEmpty()
  accommodationTypeId: string;

  @ApiProperty({
    example: 'uuid-room-type',
    description: 'UUID of the room type.',
  })
  @IsUUID()
  @IsNotEmpty()
  roomTypeId: string;

  @ApiProperty({
    example: 'uuid-bathroom-type',
    description: 'UUID of the bathroom type.',
  })
  @IsUUID()
  @IsNotEmpty()
  bathroomTypeId: string;

  @ApiProperty({
    example: 'uuid-institute-branch',
    description: 'UUID of the institute branch.',
  })
  @IsUUID()
  @IsNotEmpty()
  instituteBranchId: string;
}
