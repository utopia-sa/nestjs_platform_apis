import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { CreateBathroomTypeDto } from './dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from './dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from './dto/sub-types/create-accommodation-type.dto';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { CreateDietTypeDto } from './dto/sub-types/create-diet-type.dto';
import { convertStringBoolean } from 'src/utils/convert-string-boolean.util';
import { ApiQuery } from '@nestjs/swagger';
// import { CreateAccommodationFeeTypeDto } from './dto/sub-types/create-accommodation-fee-type.dto';

@Controller('accommodation')
export class AccommodationController {
  constructor(private accommodationService: AccommodationService) {}

  @Get('diet-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  dietTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getDietTypes(isDefaultBoolean);
  }

  @Post('diet-type')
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
  getAccommodationOfInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
  ) {
    return this.accommodationService.getAccommodation(instituteBranchId);
  }
}
