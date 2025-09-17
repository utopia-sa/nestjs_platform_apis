import { IsEnum, IsNotEmpty, IsString, IsUrl } from 'class-validator';
import { InstituteTypeEnum } from '../institute-type.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInstituteDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  name: string;

  @IsUrl()
  @IsNotEmpty()
  @ApiProperty({
    example: 'https://www.techuniversity.edu',
    description: 'Website URL of the institute',
  })
  website: string;

  @IsEnum(InstituteTypeEnum)
  @IsNotEmpty()
  @ApiProperty({
    example: InstituteTypeEnum.PARTNER,
    description: 'Type of the institute',
    enum: InstituteTypeEnum,
  })
  type: InstituteTypeEnum;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'united states of america',
    description: 'country where the institute is located',
  })
  country: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'New York',
    description: 'City where the institute is located',
  })
  city: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: '+1234567890',
    description: 'Phone Number of the institute owner',
  })
  phone: string;
}
