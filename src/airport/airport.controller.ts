import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';

import { AirportEntity } from './airport.entity';

import { CreateAirportDto } from './dto/create-air-port.dto';
import { AirportService } from './airport.service';
import { ApiBody, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UpdateAirportDto } from './dto/update-airport.dto';
import { Roles } from 'src/auth/decorators/role.decorator';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';

@Controller('airport')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
export class AirportController {
  constructor(private readonly airportService: AirportService) {}

  @Post()
  async create(@Body() dto: CreateAirportDto): Promise<AirportEntity> {
    return this.airportService.create(dto);
  }

  @Get()
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'Canada' })
  @ApiQuery({ name: 'countryId', required: false, example: 'Canada' })
  @ApiQuery({ name: 'cityId', required: false, example: 'Canada' })
  @ApiQuery({
    name: 'visibility',
    required: false,
    type: Boolean,
    description: 'Filter airport by visibility. If not sent, fetch all.',
    example: true,
  })
  async getAll(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
    @Query('visibility') visibility?: boolean, // <-- added
    @Query('countryId') countryId?: string, // <-- added
    @Query('cityId') cityId?: string, // <-- added
  ) {
    return this.airportService.findAll(
      limit,
      offset,
      searchString,
      visibility,
      countryId,
      cityId,
    );
  }

  @Patch(':id')
  @ApiBody({
    type: UpdateAirportDto,
    description: 'Fields to update for the specified airport',
    examples: {
      example1: {
        value: {
          name: 'string',
          nameAr: 'string',
          visibility: true,
          cityId: 'string',
        },
      },
    },
  })
  @ApiParam({ name: 'id', type: 'string', required: true })
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateAirportDto,
  ): Promise<AirportEntity> {
    return this.airportService.update(id, dto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'fetch ariport by id' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the airport to be fetched',
    example: '67314616-bc77-41a7-87e2-5f2b936de0fa',
  })
  async getAirportById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.airportService.getAirportById(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'delete airport by id' })
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the airport to delete',
    example: '67314616-bc77-41a7-87e2-5f2b936de0fa',
  })
  async removeAirportById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.airportService.removeAirportById(id);
  }

  @Post(':id/toggle-visibility')
  @ApiOperation({ summary: 'change the visibility of the airport' })
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the airport to enable or disable visibility',
    example: '67314616-bc77-41a7-87e2-5f2b936de0fa',
  })
  visibilityToggle(@Param('id', ParseUUIDPipe) id: string) {
    return this.airportService.visibilityToggle(id);
  }

  // @Get('')
  // getAirportOfBranch(id: string) {}
}
