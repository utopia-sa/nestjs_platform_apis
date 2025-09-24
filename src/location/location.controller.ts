import { Controller, Get, Param } from '@nestjs/common';
import { LocationService } from './location.service';

@Controller('location')
export class LocationController {
  constructor(private locationService: LocationService) {}
  @Get('countries')
  getAllCountries() {
    return this.locationService.getCountries();
  }

  @Get('cities/:country')
  getAllCities(@Param('country') country: string) {
    return this.locationService.getStates(country);
  }
}
