import { Controller, Get } from '@nestjs/common';
import { getNames, getCities } from 'country-list';
import { City, Country, State } from 'country-state-city';

@Controller('location')
export class LocationController {
  @Get()
  getAllCountries() {
    // return getNames();
    return Country.getAllCountries();
  }

  @Get('city')
  getAllCities() {
    return State.getStatesOfCountry('IN');
    // return getCities('france');
  }
}
