import {
  IsString,
  IsOptional,
  IsNumber,
  IsNotEmpty,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAccommodationDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Accommodation Name',
    description: 'The name of the accommodation in English.',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'اسم السكن',
    description: 'The name of the accommodation in Arabic.',
  })
  nameAr: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({
    example: 'A nice description.',
    description: 'Description of the accommodation in English.',
  })
  description?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({
    example: 'وصف جميل.',
    description: 'Description of the accommodation in Arabic.',
  })
  descriptionAr?: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    example: '17',
    description: 'Under this age it will have some additional fees',
  })
  underAgeSupplement: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    example: '18',
    description: 'minimum age to be accepted',
  })
  minimumAge: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({
    example: 500,
    description: 'Weekly price for the accommodation.',
  })
  pricePerWeek: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-currency',
    description: 'UUID of the currency.',
  })
  currencyId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-accommodation-type',
    description: 'UUID of the accommodation type.',
  })
  accommodationTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-room-type',
    description: 'UUID of the room type.',
  })
  roomTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-bathroom-type',
    description: 'UUID of the bathroom type.',
  })
  bathroomTypeId: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({
    example: 'uuid-institute-branch',
    description: 'UUID of the institute branch.',
  })
  instituteBranchId: string;
}
