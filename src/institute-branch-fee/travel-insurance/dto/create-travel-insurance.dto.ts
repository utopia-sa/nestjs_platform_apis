import {
  IsNotEmpty,
  IsString,
  IsArray,
  ValidateNested,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateTravelInsuranceFeeDto } from './create-travel-insurance-fee.dto';

export class CreateTravelInsuranceDto {
  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsNotEmpty()
  descriptionAr: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTravelInsuranceFeeDto)
  fees: CreateTravelInsuranceFeeDto[];

  @IsNotEmpty()
  @IsUUID()
  instituteBranchId: string; // Reference to InstituteBranchesEntity
}
