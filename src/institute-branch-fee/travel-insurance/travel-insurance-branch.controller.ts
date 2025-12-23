// ... existing imports ...
import { Controller, Post, Body } from '@nestjs/common';

import { CreateTravelInsuranceDto } from './dto/create-travel-insurance.dto';
import { TravelInsuranceService } from './travel-insurance-branch.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('InstituteBranches/TravelInsuranceFees')
@Controller('institute-branches/travel-insurance')
export class TravelInsuranceController {
  constructor(
    private readonly travelInsuranceService: TravelInsuranceService,
  ) {}

  @Post()
  async create(@Body() dto: CreateTravelInsuranceDto) {
    return this.travelInsuranceService.createTravelInsurance(dto);
  }
}
