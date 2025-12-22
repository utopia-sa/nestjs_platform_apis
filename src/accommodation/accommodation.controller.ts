import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { CreateBathroomTypeDto } from './dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from './dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from './dto/sub-types/create-accommodation-type.dto';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { CreateDietTypeDto } from './dto/sub-types/create-diet-type.dto';
import { convertStringBoolean } from 'src/utils/convert-string-boolean.util';
import { ApiExcludeEndpoint, ApiParam, ApiQuery } from '@nestjs/swagger';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { UUID } from 'typeorm/driver/mongodb/bson.typings.js';
// import { CreateAccommodationFeeTypeDto } from './dto/sub-types/create-accommodation-fee-type.dto';

@Controller('accommodation')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
export class AccommodationController {
  constructor(private accommodationService: AccommodationService) {}

  @Get('diet-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  dietTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getDietTypes(isDefaultBoolean);
  }

  @Post('diet-type')
  @ApiExcludeEndpoint()
  createDietType(@Body() createDietTypeDto: CreateDietTypeDto) {
    return this.accommodationService.createDietType(createDietTypeDto);
  }

  @Get('bathroom-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  bathroomTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getBathroomTypes(isDefaultBoolean);
  }

  @Post('bathroom-type')
  @ApiExcludeEndpoint()
  createBathroomType(@Body() createBathroomType: CreateBathroomTypeDto) {
    return this.accommodationService.createBathroomType(createBathroomType);
  }

  @Get('room-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  roomTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);

    return this.accommodationService.getRoomType(isDefaultBoolean);
  }

  @Post('room-type')
  @ApiExcludeEndpoint()
  createRoomTypes(@Body() createRoomTypeDto: CreateRoomTypeDto) {
    return this.accommodationService.createRoomType(createRoomTypeDto);
  }

  @Get('type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  accommodationTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getAccommodationType(isDefaultBoolean);
  }

  @Post('type')
  @ApiExcludeEndpoint()
  createAccommodationTypes(@Body() accommodationTypeDto: AccommodationTypeDto) {
    return this.accommodationService.createAccommodationType(
      accommodationTypeDto,
    );
  }

  @Post()
  createAccommodation(@Body() createAccommodationDto: CreateAccommodationDto) {
    return this.accommodationService.createAccommodation(
      createAccommodationDto,
    );
  }

  @Get(':instituteBranchId')
  @ApiParam({
    name: 'instituteBranchId',
    type: UUID,
    description:
      'Unique identifier of the institute branch whose accommodations are to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  getAccommodationOfInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
  ) {
    return this.accommodationService.getAccommodation(instituteBranchId);
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the Accommodation to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  getAccommodationById(@Param('id') accommodationId: string) {
    return this.accommodationService.getAccommodationById(accommodationId);
  }
}
