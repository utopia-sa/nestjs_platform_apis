// update-travel-insurance-fee.dto.ts
import { PartialType } from '@nestjs/swagger';
import { CreateTravelInsuranceFeeDto } from './create-travel-insurance-fee.dto';

export class UpdateTravelInsuranceDto extends PartialType(
    CreateTravelInsuranceFeeDto,
) { }