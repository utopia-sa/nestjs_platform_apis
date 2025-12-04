import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { LocationService } from './location.service';

@Controller('location')
export class LocationController {
  constructor(private locationService: LocationService) {}

  @Get('countries')
  getAllCountries(
    @Query('limit', ParseIntPipe) limit: number,
    @Query('offset', ParseIntPipe) offset: number,
  ) {
    return this.locationService.getCountries(limit, offset);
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
