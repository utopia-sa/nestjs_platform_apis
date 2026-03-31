import { Injectable } from '@nestjs/common';
import { CountryService } from './services/country.service';
import { StateService } from './services/state.service';
import { CityService } from './services/city.service';
import { CityWithStateDto } from './Dto/city-with-state.dto';
import { UpdateCityArabicNameDto } from './Dto/update-city-arabic-name.dto';
import { PaginationSearchDto } from '../common/dto/pagination-search.dto';
import { SearchQueryDto } from '../common/dto/search-query.dto';
import { ICountry, IState } from 'country-state-city';

/**
 * Facade over CountryService, StateService, and CityService.
 * Preserves the original LocationService public API so external consumers
 * (FormService, InstituteBranchService) don't break.
 */
@Injectable()
export class LocationService {
  constructor(
    private readonly countryService: CountryService,
    private readonly stateService: StateService,
    private readonly cityService: CityService,
  ) {}

  // ── Country delegates ───────────────────────────────────────

  getCountries(
    limit: number,
    offset: number,
    searchString?: string,
    id?: string,
  ) {
    return this.countryService.getCountries(limit, offset, searchString, id);
  }

  getCountryById(id: string) {
    return this.countryService.getCountryById(id);
  }

  getAllCountriesRecords(limit: number, offset: number, searchString?: string) {
    return this.countryService.getAllCountriesRecords(
      limit,
      offset,
      searchString,
    );
  }

  createCountryEntities(countries: ICountry[]) {
    return this.countryService.createCountryEntities(countries);
  }

  getCountryRecord(countryIso: string) {
    return this.countryService.getCountryRecord(countryIso);
  }

  allowedCountries() {
    return this.countryService.allowedCountries();
  }

  // ── State delegates ─────────────────────────────────────────

  getStates(
    countryId: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    return this.stateService.getStates(countryId, limit, offset, searchString);
  }

  getStateRecordsOfCountry(countryId: string) {
    return this.stateService.getStateRecordsOfCountry(countryId);
  }

  getStateRecord(stateIso: string) {
    return this.stateService.getStateRecord(stateIso);
  }

  createStateEntities(states: IState[], countryId: string) {
    return this.stateService.createStateEntities(states, countryId);
  }

  createStateRecord(state: IState, countryId: string) {
    return this.stateService.createStateRecord(state, countryId);
  }

  // ── City delegates ──────────────────────────────────────────

  getCities(countryId: string, stateId?: string) {
    return this.cityService.getCities(countryId, stateId);
  }

  getCityRecord(cityName: string, stateId: string, countryId: string) {
    return this.cityService.getCityRecord(cityName, stateId, countryId);
  }

  getCitiesOfCountry(
    countryId: string,
    limit: number,
    offset: number,
    searchString?: string,
  ) {
    return this.cityService.getCitiesOfCountry(
      countryId,
      limit,
      offset,
      searchString,
    );
  }

  // getCitiesOfState(
  //   countryId: string,
  //   stateCode: string,
  //   limit: number,
  //   offset: number,
  //   searchString?: string,
  // ) {
  //   return this.cityService.getCitiesOfState(
  //     countryId,
  //     stateCode,
  //     limit,
  //     offset,
  //     searchString,
  //   );
  // }

  enableCity(cityWithState: CityWithStateDto) {
    return this.cityService.enableCity(cityWithState);
  }

  enableToggleCity(cityWithState: CityWithStateDto) {
    return this.cityService.enableToggleCity(cityWithState);
  }

  getEnabledCitiesOfCountry(
    countryId: string,
    queryParams: PaginationSearchDto,
  ) {
    return this.cityService.getEnabledCitiesOfCountry(countryId, queryParams);
  }

  getInstituteCities(queryParam: SearchQueryDto) {
    return this.cityService.getInstituteCities(queryParam);
  }

  updateCityArabicName(payload: UpdateCityArabicNameDto) {
    return this.cityService.updateCityArabicName(payload);
  }
}
