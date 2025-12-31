// update-travel-insurance-fee.dto.ts
import { ApiPropertyOptional, OmitType, PartialType } from '@nestjs/swagger';
import { CreateTravelInsuranceDto } from './create-travel-insurance.dto';
import { UpdateTravelInsuranceFeeDto } from './update-travel-insurance-fee.dto';
import { Type } from 'class-transformer';
import { IsArray, IsOptional, ValidateNested } from 'class-validator';

export class UpdateTravelInsuranceDto extends PartialType(
  OmitType(CreateTravelInsuranceDto, ['fees']),
) {
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UpdateTravelInsuranceFeeDto)
  @ApiPropertyOptional({
    type: () => UpdateTravelInsuranceFeeDto,
    isArray: true,
    description: 'List of fees belonging to the travel insurance',
  })
  fees?: UpdateTravelInsuranceFeeDto[];
}
