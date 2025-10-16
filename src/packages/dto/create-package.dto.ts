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

export class CreatePackageDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsOptional()
  nameAr?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  descriptionAr?: string;

  @IsString()
  @IsNotEmpty()
  imgUrl: string;

  @IsNumber()
  @IsNotEmpty()
  price: number;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  currencyId: string;

  @IsBoolean()
  @IsOptional()
  visibility?: boolean;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  serviceId: string;

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  instituteBranchId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePackageDuration)
  packageDurations: CreatePackageDuration[];
}
