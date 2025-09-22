import { DataSource } from 'typeorm';
import { Country } from 'country-state-city';

import { CountryEntity } from '../../location/country.entity';
import { TimezoneEntity } from '../../location/timezone.entity';

export async function seedCountries(dataSource: DataSource) {
  const countryRepo = dataSource.getRepository(CountryEntity);
  const timezoneRepo = dataSource.getRepository(TimezoneEntity);

  const contries = Country.getAllCountries();
  const contriesEntities: CountryEntity[] = [];
  for (const c of contries) {
    let timezoneEntities;
    if (c.timezones) {
      const timezonesMap = c.timezones.map((tz: any) => ({
        zoneName: tz.zoneName,
        gmtOffset: tz.gmtOffset,
        gmtOffsetName: tz.gmtOffsetName,
        abbreviation: tz.abbreviation,
        tzName: tz.tzName,
      }));
      //   = timezoneRepo.create(timezones);
      timezoneEntities = timezoneRepo.create(timezonesMap);
    }
    const country = countryRepo.create({
      name: c.name,
      nameLowerCase: c.name.toLowerCase(),
      isoCode: c.isoCode,
      flag: c.flag,
      phoneCode: c.phonecode.includes('and')
        ? c.phonecode.split('and')[0].trim()
        : c.phonecode.trim(),
      currency: c.currency,
      latitude: parseFloat(c.latitude),
      longitude: parseFloat(c.longitude),
      timezones: timezoneEntities ? timezoneEntities : undefined,
    });
    contriesEntities.push(country);
  }
  await countryRepo.save(contriesEntities);
  console.log(`Countries Inserted`);
  // console.log(`Inserted country: ${country.name}`);
}
