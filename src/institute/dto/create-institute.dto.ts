import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
} from 'class-validator';
import { InstituteTypeEnum } from '../institute-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import { Type } from 'class-transformer';
import { CreateInstituteBranchDto } from '../../institute-branch/dto/create-institute-branch.dto';

export class CreateInstituteDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Tech University',
    description: 'Name of the institute',
  })
  nameAr: string;

  @IsUrl()
  @IsNotEmpty()
  @ApiProperty({
    example: 'https://www.techuniversity.edu',
    description: 'Website URL of the institute',
  })
  website: string;

  @IsString()
  @IsOptional()
  email?: string;

  // @IsUrl()
  // @IsNotEmpty()
  // @ApiProperty({
  //   example: 'https://www.techuniversity.edu',
  //   description: 'Website URL of the institute',
  // })
  // logoUrl: string;

  @IsNotEmpty()
  @ApiProperty({
    example: true,
    description:
      'visibility of the institute (whether it should be publicly shown)',
    default: false,
    type: Boolean,
  })
  visibility: boolean;

  @IsEnum(InstituteTypeEnum)
  @IsNotEmpty()
  @ApiProperty({
    example: InstituteTypeEnum.PARTNER,
    description: 'Type of the institute',
    enum: InstituteTypeEnum,
  })
  type: InstituteTypeEnum;

  // @IsString()
  @IsNotEmpty()
  @IsArray()
  @ApiProperty({
    example: ['+1234567890', '+1987654321'],
    description: 'Phone Number of the institute owner',
  })
  uniPhones: string[];

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateInstituteBranchDto)
  @ApiPropertyOptional({
    type: () => CreateInstituteBranchDto,
    isArray: true,
    description: 'List of branches belonging to the institute',
  })
  branches?: CreateInstituteBranchDto[];
}
