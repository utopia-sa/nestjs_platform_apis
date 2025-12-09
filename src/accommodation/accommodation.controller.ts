import { Controller, Get } from '@nestjs/common';
import { AccommodationService } from './accommodation.service';

@Controller('accommodation')
export class AccommodationController {
  constructor(private accommodationService: AccommodationService) {}

  @Get('bathroom-type')
  bathroomTypes() {
    return this.accommodationService.getBathroomTypes();
  }

  @Get('room-type')
  roomTypes() {
    return this.accommodationService.getRoomType();
  }

  @Get('type')
  accommodationTypes() {
    return this.accommodationService.getAccommodationType();
  }
}
