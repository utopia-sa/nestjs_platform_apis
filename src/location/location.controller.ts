import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { LocationService } from './location.service';
import { CityWithStateDto } from './Dto/city-with-state.dto';
import { ApiQuery } from '@nestjs/swagger';

@Controller('location')
export class LocationController {
  constructor(private locationService: LocationService) {}

  @Get('countries')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getAllCountries(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.locationService.getCountries(limit, offset);
  }

  @Get('states/:country')
  getAllState(@Param('country', new ParseUUIDPipe()) country: string) {
    return this.locationService.getStates(country);
  }

  // @Get('cities/:country')
  // getAllCities(
  //   @Param('country', new ParseUUIDPipe()) country: string,
  //   @Query('state') state?: string,
  // ) {
  //   return this.locationService.getCities(country, state);
  // }

  @Get('allowed-countries')
  allowedCountries() {
    return this.locationService.allowedCountries();
  }

  @Get('cities/:country')
  getCitiesOfCountry(
    @Param(
      'country',
      new ParseUUIDPipe({
        exceptionFactory: () => {
          return new BadRequestException('country must be a valid UUID');
        },
      }),
    )
    countryId: string,
  ) {
    return this.locationService.getCitiesOfCountry(countryId);
  }

  @Post('enable-city')
  enableCity(@Body() cityWithState: CityWithStateDto) {
    return this.locationService.enableCity(cityWithState);
  }

  @Get('enabled-cities/:countryId')
  enabledCities(
    @Param(
      'country',
      new ParseUUIDPipe({
        exceptionFactory: () => {
          return new BadRequestException('country must be a valid UUID');
        },
      }),
    )
    countryId: string,
  ) {
    return this.locationService.getEnabledCitiesOfCountry(countryId);
  }
}
