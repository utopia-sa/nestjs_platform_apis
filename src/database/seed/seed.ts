import createDataSource from '../typeorm.config';
import { addAdmissionTypes } from './admission/admission-type.seed';
import { allowedCountries } from './countries/allowed-countries.seed';
import { seedCountries } from './countries/contries.seed';
async function runSeed() {
  const dataSource = await createDataSource;
  //   createDataSource();
  await dataSource.initialize();

  console.log('🌱 Running seeds...');
  // COUNTRIES
  await seedCountries(dataSource);

  await allowedCountries(dataSource);
  // COUNTRIES

  // ADMISSION
  await addAdmissionTypes(dataSource);
  // ADMISSION

  console.log('✅ Seeding complete');

  await dataSource.destroy();

  console.log('SHOW RAWAN BITBUCKET INTEGRATION again');
}

runSeed().catch((err) => {
  console.error('❌ Seeding failed', err);
  process.exit(1);
});
