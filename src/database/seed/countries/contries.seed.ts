import { DataSource, Repository } from 'typeorm';
import { Country } from 'country-state-city';

import { CountryEntity } from '../../../location/country.entity';
import { TimezoneEntity } from '../../../location/timezone.entity';
import { ICountry, Timezones } from 'country-state-city/lib/interface';
import * as i18nCountries from 'i18n-iso-countries';
import arLocale from 'i18n-iso-countries/langs/ar.json';

i18nCountries.registerLocale(arLocale);

export async function seedCountries(dataSource: DataSource) {
  const countryRepo = dataSource.getRepository(CountryEntity);
  const timezoneRepo = dataSource.getRepository(TimezoneEntity);

  const countriesRecordsCount = await GetCountriesCount(countryRepo);

  const isCountriesLoaded: boolean = countriesRecordsCount > 0 ? true : false;

  if (isCountriesLoaded) {
    // console.log(`Countries already loaded`);
    return;
  }

  // console.log(`Countries will be loaded ${countriesRecordsCount}`);
  const countries = Country.getAllCountries();
  const countriesEntities: CountryEntity[] = [];

  for (const c of countries) {
    let timezoneEntities: TimezoneEntity[] = [];
    if (c.timezones) {
      timezoneEntities = createTimezoneEntities(timezoneRepo, c.timezones);
    }
    const countryEntity = createCountryEntity(countryRepo, c, timezoneEntities);
    countriesEntities.push(countryEntity);
  }

  const countriesRecords = await countryRepo.save(countriesEntities);
  // console.log(`Countries Inserted ${countriesRecords.length}`);
}

async function GetCountriesCount(countryRepo: Repository<CountryEntity>) {
  return await countryRepo.count();
}

function createTimezoneEntities(
  timezoneRepo: Repository<TimezoneEntity>,
  timezones: Timezones[],
) {
  const timezonesMap = timezones.map((tz: any) => ({
    zoneName: tz.zoneName,
    gmtOffset: tz.gmtOffset,
    gmtOffsetName: tz.gmtOffsetName,
    abbreviation: tz.abbreviation,
    tzName: tz.tzName,
  }));
  return timezoneRepo.create(timezonesMap);
}

function createCountryEntity(
  countryRepo: Repository<CountryEntity>,
  c: ICountry,
  timezoneEntities: TimezoneEntity[],
) {
  const gulfIsoCodes = ['SA', 'AE', 'KW', 'OM', 'QA', 'BH'];
  const nameAr = i18nCountries.getName(c.isoCode, 'ar') || c.name;

  return countryRepo.create({
    name: c.name,
    nameAr: nameAr,
    nameLowerCase: c.name.toLowerCase(),
    isoCode: c.isoCode,
    flag: c.flag,
    phoneCode: c.phonecode.includes('and')
      ? c.phonecode.split('and')[0].trim()
      : c.phonecode.trim(),
    currency: c.currency,
    latitude: parseFloat(c.latitude),
    longitude: parseFloat(c.longitude),
    timezones: timezoneEntities.length > 0 ? timezoneEntities : undefined,
    isAllowed: gulfIsoCodes.includes(c.isoCode),
  });
}
