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
  @ApiQuery({ name: 'searchString', required: false, example: 'Canada' })
  getAllCountries(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
  ) {
    return this.locationService.getCountries(limit, offset, searchString);
  }

  @Get('states/:countryId')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'Cairo' })
  getAllState(
    @Param('countryId', new ParseUUIDPipe()) country: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
  ) {
    return this.locationService.getStates(country, limit, offset, searchString);
  }

  @Get('cities/:stateCode')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: '' })
  getCitiesOfState(
    @Param('stateCode') stateCode: string,
    @Query(
      'countryId',
      new ParseUUIDPipe({
        exceptionFactory: () => {
          return new BadRequestException('country must be a valid UUID');
        },
      }),
    )
    countryId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
  ) {
    return this.locationService.getCitiesOfState(
      countryId,
      stateCode,
      limit,
      offset,
      searchString,
    );
  }

  @Get('allowed-countries')
  allowedCountries() {
    return this.locationService.allowedCountries();
  }

  @Get('cities/:countryId')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getCitiesOfCountry(
    @Param(
      'countryId',
      new ParseUUIDPipe({
        exceptionFactory: () => {
          return new BadRequestException('country must be a valid UUID');
        },
      }),
    )
    countryId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.locationService.getCitiesOfCountry(countryId, limit, offset);
  }

  @Post('toggle-enable-city')
  enableCity(@Body() cityWithState: CityWithStateDto) {
    return this.locationService.enableCity(cityWithState);
  }

  @Get('enabled-cities/:countryId')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  enabledCities(
    @Param(
      'countryId',
      new ParseUUIDPipe({
        exceptionFactory: () => {
          return new BadRequestException('countryId must be a valid UUID');
        },
      }),
    )
    countryId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.locationService.getEnabledCitiesOfCountry(
      countryId,
      limit,
      offset,
    );
  }
}
