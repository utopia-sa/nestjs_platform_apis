import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { LocationService } from './location.service';

@Controller('location')
export class LocationController {
  constructor(private locationService: LocationService) {}

  @Get('countries')
  getAllCountries() {
    return this.locationService.getCountries();
  }

  @Get('states/:country')
  getAllState(@Param('country', new ParseUUIDPipe()) country: string) {
    return this.locationService.getStates(country);
  }

  @Get('cities/:country')
  getAllCities(
    @Param('country', new ParseUUIDPipe()) country: string,
    @Query('state') state?: string,
  ) {
    return this.locationService.getCities(country, state);
  }

  @Get('allowed-countries')
  allowedCountries() {
    return this.locationService.allowedCountries();
  }
}
