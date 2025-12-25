import {
  IsNotEmpty,
  IsString,
  IsArray,
  ValidateNested,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateTravelInsuranceFeeDto } from './create-travel-insurance-fee.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTravelInsuranceDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  description: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  descriptionAr: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateTravelInsuranceFeeDto)
  @ApiProperty({ type: CreateTravelInsuranceFeeDto })
  fees: CreateTravelInsuranceFeeDto[];

  @IsNotEmpty()
  @IsUUID()
  @ApiProperty()
  instituteBranchId: string; // Reference to InstituteBranchesEntity
}
