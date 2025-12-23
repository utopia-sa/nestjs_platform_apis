import { Body, Controller, Post } from '@nestjs/common';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { AirportTransferFeeService } from './air-port-transfer-fee.service';
import { ApiTags } from '@nestjs/swagger';

@Controller('institute-branches/airport-fees')
@ApiTags('InstituteBranches/AirportFees')
export class AirportTransferFeeController {
  constructor(private airportService: AirportTransferFeeService) {}

  @Post()
  async create(@Body() createDto: CreateAirportTransferFeeDto) {
    return this.airportService.createAirportFee(createDto);
  }
}
