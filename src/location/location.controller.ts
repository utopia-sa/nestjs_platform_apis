import {
  BadRequestException,
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { LocationService } from './location.service';
import { CityWithStateDto } from './Dto/city-with-state.dto';
import { ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UpdateCityArabicNameDto } from './Dto/update-city-arabic-name.dto';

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

  // @Get('states/:countryId')
  // @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  // @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  // @ApiQuery({ name: 'searchString', required: false, example: 'Cairo' })
  // getAllState(
  //   @Param('countryId', new ParseUUIDPipe()) country: string,
  //   @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  //   @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  //   @Query('searchString') searchString?: string,
  // ) {
  //   return this.locationService.getStates(country, limit, offset, searchString);
  // }

  // @Get('cities/:stateCode')
  // @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  // @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  // @ApiQuery({ name: 'searchString', required: false, example: '' })
  // getCitiesOfState(
  //   @Param('stateCode') stateCode: string,
  //   @Query(
  //     'countryId',
  //     new ParseUUIDPipe({
  //       exceptionFactory: () => {
  //         return new BadRequestException('state must be a valid UUID');
  //       },
  //     }),
  //   )
  //   countryId: string,
  //   @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  //   @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  //   @Query('searchString') searchString?: string,
  // ) {
  //   return this.locationService.getCitiesOfState(
  //     countryId,
  //     stateCode,
  //     limit,
  //     offset,
  //     searchString,
  //   );
  // }

  @Get('allowed-countries')
  allowedCountries() {
    return this.locationService.allowedCountries();
  }

  @Get('cities/:countryId')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiParam({
    name: 'countryId',
    type: String,
    description: 'The UUID of the country',
    example: 'c993c9d3-966a-4b14-a2d3-6c8e7fd65d83',
  })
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
    @Query('searchString') searchString?: string,
  ) {
    console.log(countryId);
    return this.locationService.getCitiesOfCountry(
      countryId,
      limit,
      offset,
      searchString,
    );
  }

  @Post('toggle-enable-city')
  @ApiBody({ type: CityWithStateDto })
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

  @Get('institute/cities')
  @ApiQuery({
    name: 'searchString',
    required: false,
    type: String,
    example: 'Manchester',
  })
  getInstitutesCities(@Query('searchString') searchString?: string) {
    return this.locationService.getInstituteCities(searchString);
  }

  @Patch('city-arabic-name')
  @ApiBody({ type: UpdateCityArabicNameDto })
  async updateCityArabicName(@Body() payload: UpdateCityArabicNameDto) {
    return this.locationService.updateCityArabicName(payload);
  }
}
