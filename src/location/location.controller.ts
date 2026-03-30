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
  UseInterceptors,
} from '@nestjs/common';

import { CityWithStateDto } from './Dto/city-with-state.dto';
import { ApiBody, ApiParam, ApiQuery } from '@nestjs/swagger';
import { UpdateCityArabicNameDto } from './Dto/update-city-arabic-name.dto';
import { CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { PaginationSearchDto } from '../common/dto/pagination-search.dto';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { LocationService } from './location.service';

@Controller('location')
export class LocationController {
  constructor(private locationService: LocationService) {}

  @Get('countries/:id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'The UUID of the country',
    example: 'c993c9d3-966a-4b14-a2d3-6c8e7fd65d83',
  })
  getCountryById(
    @Param(
      'id',
      new ParseUUIDPipe({
        exceptionFactory: () => {
          return new BadRequestException('country must be a valid UUID');
        },
      }),
    )
    id: string,
  ) {
    return this.locationService.getCountryById(id);
  }

  @Get('countries')
  // @UseInterceptors(CacheInterceptor)
  // @CacheKey('countries')
  // @CacheTTL(10000)
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'Canada' })
  @ApiQuery({
    name: 'id',
    required: false,
    type: String,
    example: 'c993c9d3-966a-4b14-a2d3-6c8e7fd65d83',
  })
  getAllCountries(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
    @Query('id') id?: string,
  ) {
    return this.locationService.getCountries(limit, offset, searchString, id);
  }

  @Get('allowed-countries')
  @UseInterceptors(CacheInterceptor)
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
    return this.locationService.getCitiesOfCountry(
      countryId,
      limit,
      offset,
      searchString,
    );
  }

  @Post('toggle-enable-city')
  @ApiBody({ type: CityWithStateDto })
  enableToggleCity(@Body() cityWithState: CityWithStateDto) {
    return this.locationService.enableToggleCity(cityWithState);
  }

  @Post('enable-city')
  @ApiBody({ type: CityWithStateDto })
  enableCity(@Body() cityWithState: CityWithStateDto) {
    return this.locationService.enableCity(cityWithState);
  }

  @Get('enabled-cities/:countryId')
  // @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  // @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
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
    // @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    // @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query() queryParams: PaginationSearchDto,
  ) {
    return this.locationService.getEnabledCitiesOfCountry(
      countryId,
      queryParams,
    );
  }

  @Get('institute/cities')
  @ApiQuery({
    name: 'searchString',
    required: false,
    type: String,
    example: 'Manchester',
  })
  getInstitutesCities(@Query() queryParam: SearchQueryDto) {
    return this.locationService.getInstituteCities(queryParam);
  }

  @Patch('city-arabic-name')
  @ApiBody({ type: UpdateCityArabicNameDto })
  async updateCityArabicName(@Body() payload: UpdateCityArabicNameDto) {
    return this.locationService.updateCityArabicName(payload);
  }
}
