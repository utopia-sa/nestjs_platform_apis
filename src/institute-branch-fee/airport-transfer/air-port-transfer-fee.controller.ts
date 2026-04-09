import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { UpdateAirportTransferFeeDto } from './dto/update-airport-fee.dto';
import { CreateAirPortFeeTypeDto } from './dto/create-airport-fee-type.dto';
import { UpdateAirportFeeTypeDto } from './dto/update-airport-fee-type.dto';
import { AirportTransferFeeService } from './air-port-transfer-fee.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiExcludeEndpoint,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { RolesGuard } from '../../auth/guards/role.guard';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../../user/role.enum';
import { Roles } from '../../auth/decorators/role.decorator';
import { boolean } from 'zod';

@Controller('institute-branches/airport-fees')
@ApiTags('InstituteBranches/AirportFees')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
export class AirportTransferFeeController {
  constructor(private readonly airportService: AirportTransferFeeService) {}

  ////// airport fee types endpoints //////

  @Get('/type')
  @ApiOperation({ summary: 'get all the airport fee types' })
  async findAllFeeTypes() {
    return await this.airportService.findAllFeeTypes();
  }

  @Post('/type')
  @ApiOperation({ summary: 'create a new airport fee type' })
  @ApiExcludeEndpoint()
  async createAirportFeeType(@Body() createDto: CreateAirPortFeeTypeDto) {
    return await this.airportService.createAirportFeeType(createDto);
  }

  @Patch('/type/:id')
  @ApiOperation({ summary: 'update the airport fee type' })
  @ApiExcludeEndpoint()
  async updateAirportFeeType(
    @Param('id') id: string,
    @Body() updateDto: UpdateAirportFeeTypeDto,
  ) {
    return await this.airportService.updateAirportFeeType(id, updateDto);
  }

  @Delete('/type/:id')
  @ApiOperation({ summary: 'delete the airport fee type' })
  @ApiExcludeEndpoint()
  async removeAirportFeeType(@Param('id') id: string) {
    return await this.airportService.removeAirportFeeType(id);
  }

  ////// airport fee endpoints //////

  @Post()
  @ApiOperation({ summary: 'create new airport fees' })
  @ApiBody({ type: CreateAirportTransferFeeDto })
  async createAirportFee(
    @Body() createAirportFeeArray: CreateAirportTransferFeeDto,
  ) {
    return await this.airportService.createAirportFee(createAirportFeeArray);
  }

  @Get('institute-branch/:instituteBranchId')
  @UseGuards(JwtAuthGuard)
  @ApiParam({
    name: 'instituteBranchId',
    type: String,
    description: 'Unique identifier of the institute branch',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'arrival fee' })
  @ApiOperation({
    summary: 'fetch all the airport fees for a specific institute branch',
  })
  @ApiQuery({
    name: 'visibility',
    required: false,
    type: Boolean,
    description: 'Filter airport fees by visibility',
    example: true,
  })
  async findAllFeesByInstituteBranch(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('visibility') visibility?: boolean,
  ) {
    return await this.airportService.findAirportFeesOfBranch(
      instituteBranchId,
      limit,
      offset,
      visibility,
    );
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'fetch airport fee by id' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the airport fee',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  async findFeeById(@Param('id') feeId: string) {
    return await this.airportService.findFee(feeId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'update the airport fee' })
  async updateAirportFee(
    @Param('id') id: string,
    @Body() updateDto: UpdateAirportTransferFeeDto,
  ) {
    return await this.airportService.updateAirportFee(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'delete the airport fee' })
  async removeAirportFee(@Param('id') id: string) {
    return await this.airportService.removeAirportFee(id);
  }

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the course to delete',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.airportService.visibilityToggle(id);
  }
}
