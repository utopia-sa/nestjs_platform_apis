import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { CreateBathroomTypeDto } from './dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from './dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from './dto/sub-types/create-accommodation-type.dto';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { CreateDietTypeDto } from './dto/sub-types/create-diet-type.dto';
// import { CreateAccommodationFeeTypeDto } from './dto/sub-types/create-accommodation-fee-type.dto';

@Controller('accommodation')
export class AccommodationController {
  constructor(private accommodationService: AccommodationService) {}

  @Get('diet-type')
  dietTypes() {
    return this.accommodationService.getDietTypes();
  }
  @Post('diet-type')
  createDietType(@Body() createDietTypeDto: CreateDietTypeDto) {
    return this.accommodationService.createDietType(createDietTypeDto);
  }

  @Get('bathroom-type')
  bathroomTypes() {
    return this.accommodationService.getBathroomTypes();
  }
  @Post('bathroom-type')
  createBathroomType(@Body() createBathroomType: CreateBathroomTypeDto) {
    return this.accommodationService.createBathroomType(createBathroomType);
  }

  @Get('room-type')
  roomTypes() {
    return this.accommodationService.getRoomType();
  }

  @Post('room-type')
  createRoomTypes(@Body() createRoomTypeDto: CreateRoomTypeDto) {
    return this.accommodationService.createRoomType(createRoomTypeDto);
  }

  @Get('type')
  accommodationTypes() {
    return this.accommodationService.getAccommodationType();
  }

  @Post('type')
  createAccommodationTypes(@Body() accommodationTypeDto: AccommodationTypeDto) {
    return this.accommodationService.createAccommodationType(
      accommodationTypeDto,
    );
  }

  // @Get('fee-type')
  // accommodationFeeTypes() {
  //   return this.accommodationService.getAccommodationFeeType();
  // }

  // @Post('fee-type')
  // createAccommodationFeeTypes(
  //   @Body() accommodationTypeDto: CreateAccommodationFeeTypeDto,
  // ) {
  //   return this.accommodationService.createAccommodationFeeType(
  //     accommodationTypeDto,
  //   );
  // }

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
