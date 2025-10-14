import createDataSource from '../typeorm.config';
import { addAdmissionTypes } from './admission/admission-type.seed';
import { allowedCountries } from './countries/allowed-countries.seed';
import { seedCountries } from './countries/contries.seed';
import { seedUsers } from './user/user.seed';
async function runSeed() {
  const dataSource = await createDataSource;
  //   createDataSource();
  await dataSource.initialize();

  console.log('🌱 Running seeds...');

  // USERS
  await seedUsers(dataSource);
  // USERS

  // COUNTRIES
  await seedCountries(dataSource);

  await allowedCountries(dataSource);
  // COUNTRIES

  // ADMISSION
  await addAdmissionTypes(dataSource);
  // ADMISSION

  console.log('✅ Seeding complete');

  await dataSource.destroy();
}

runSeed().catch((err) => {
  console.error('❌ Seeding failed', err);
  process.exit(1);
});
