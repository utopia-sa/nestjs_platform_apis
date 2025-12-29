import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { AirportTransferFeeService } from './air-port-transfer-fee.service';
import { ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';

@Controller('institute-branches/airport-fees')
@ApiTags('InstituteBranches/AirportFees')
export class AirportTransferFeeController {
  constructor(private airportService: AirportTransferFeeService) {}

  @Post()
  async create(@Body() createDto: CreateAirportTransferFeeDto) {
    return this.airportService.createAirportFee(createDto);
  }

  @Get('institute-branch/:instituteBranchId')
  @ApiParam({
    name: 'instituteBranchId',
    type: String,
    description:
      'Unique identifier of the institute branch whose accommodations are to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getAccommodationOfInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.airportService.getFeesOfInstitute(
      instituteBranchId,
      limit,
      offset,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'fetch all the sessional fees' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the sessional id to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  getAllFees(@Param('id') id: string) {
    return this.airportService.getFeeById(id);
  }

  @Get('/type')
  async getTypes() {
    return this.airportService.getTypes();
  }
}
