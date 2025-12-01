import { CountryEntity } from 'src/location/country.entity';
import { DataSource, In, Repository } from 'typeorm';

const gulfIsoCodes = ['SA', 'AE', 'KW', 'OM', 'QA', 'BH'];

export async function allowedCountries(dataSource: DataSource) {
  // console.log('Starting Updating the Allowed Countries');
  const countryRepo = dataSource.getRepository(CountryEntity);

  const countries = await getSpacificCountriesByIso(countryRepo, gulfIsoCodes);

  if (countries.length == 0) {
    // console.log('No Countries Has Been Retrieved');
    return;
  }

  // console.log(`Retrieved ${countries.length} countries.`); // Log the number of countries retrieved

  const updatedCountries: CountryEntity[] = [];
  for (const country of countries) {
    country.isAllowed = true;
    updatedCountries.push(country);
  }

  // console.log(`Updating ${updatedCountries.length} countries to allowed.`); // Log the number of countries updated

  if (updatedCountries.length > 0) {
    await countryRepo.save(updatedCountries);
    // console.log(`Successfully saved ${updatedCountries.length} countries.`); // Log success message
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
