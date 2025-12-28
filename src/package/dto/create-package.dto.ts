import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreatePackageDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  nameAr?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  descriptionAr?: string;

  // @IsOptional()
  // @IsUrl()
  // imageUrl?: string;

  @IsNotEmpty()
  @IsUUID()
  courseId: string;

  @IsNotEmpty()
  @IsUUID()
  accommodationId: string; // Accept accommodation id (number) from client

  @IsOptional()
  @IsUUID()
  travelInsuranceFeeId?: string; // id of travelInsuranceFee

  @IsOptional()
  @IsUUID()
  airportFeeId: string; // id of airport transfer fee

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => String)
  packageCourseFees?: string[]; // Array of ids or a different DTO if you use nested creation
}
