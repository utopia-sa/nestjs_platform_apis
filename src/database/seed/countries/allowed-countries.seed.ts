import { CountryEntity } from '../../../location/entitites/country.entity';
import { DataSource, In, Repository } from 'typeorm';

const gulfIsoCodes = ['SA', 'AE', 'KW', 'OM', 'QA', 'BH'];

export async function allowedCountries(dataSource: DataSource) {
  const countryRepo = dataSource.getRepository(CountryEntity);

  const countries = await getSpacificCountriesByIso(countryRepo, gulfIsoCodes);

  if (countries.length == 0) {
    return;
  }

  const updatedCountries: CountryEntity[] = [];
  for (const country of countries) {
    country.isAllowed = true;
    updatedCountries.push(country);
  }

  if (updatedCountries.length > 0) {
    await countryRepo.save(updatedCountries);
  }
}

async function getSpacificCountriesByIso(
  countryRepo: Repository<CountryEntity>,
  countriesIso: string[],
) {
  return await countryRepo.find({
    select: { id: true, isAllowed: true },
    where: { isoCode: In(countriesIso), isAllowed: false },
  });
}
