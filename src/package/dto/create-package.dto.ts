import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';

import { CreatePackageCourseFeeDto } from './create-package-course-fee.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreatePackageDto {
  // @IsNotEmpty()
  // @IsString()
  // @ApiProperty()
  // name: string;

  // @IsOptional()
  // @IsString()
  // @ApiProperty()
  // nameAr?: string;

  // @IsOptional()
  // @IsString()
  // @ApiProperty()
  // description?: string;

  // @IsOptional()
  // @IsString()
  // @ApiProperty()
  // descriptionAr?: string;

  // @IsOptional()
  // @IsUrl()
  // imageUrl?: string;

  @IsNotEmpty()
  @IsUUID()
  @ApiProperty()
  courseId: string;

  // @ValidateNested({ each: true })
  // @ApiProperty({ type: CreatePackageCourseFeeDto, isArray: true })
  // packageCourseFees: CreatePackageCourseFeeDto[];

  @ValidateNested({ each: true })
  @ApiProperty()
  @Type(() => CreatePackageCourseFeeDto) // This line is critical!
  @ApiProperty({ type: CreatePackageCourseFeeDto, isArray: true })
  packageCourseFees: CreatePackageCourseFeeDto[];

  @IsOptional()
  @IsUUID()
  @ApiProperty()
  accommodationId?: string; // Accept accommodation id (number) from client

  @IsOptional()
  @IsUUID()
  @ApiProperty()
  travelInsuranceFeeId?: string; // id of travelInsuranceFee

  @IsOptional()
  @IsUUID()
  @ApiProperty()
  airportFeeId?: string; // id of airport transfer fee
}
