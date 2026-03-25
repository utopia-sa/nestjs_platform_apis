import createDataSource from '../typeorm.config';
import { seedAccommodationBathroomTypes } from './accommodation/bathroom-type/accommodation-bathroom-type-.seed';
import { seedAccommodationDietTypes } from './accommodation/diet/accommodation-diet-type.seed';
import { seedAccommodationRoomTypes } from './accommodation/room-type/accommodation-room-type.seed';
import { seedAccommodationTypes } from './accommodation/type/accommodation-type.seed';
import { addAdmissionTypes } from './admission/admission-type.seed';
import { loadAirportTransferTypes } from './airport-transfeer-type/airport-transfeer-type.seed';
import { seedAssetType } from './asset/asset-type.seed';
import { seedCategories } from './categories/categories.seed';
import { allowedCountries } from './countries/allowed-countries.seed';
import { seedCountries } from './countries/contries.seed';
import { loadCurrency } from './currency/currency.seed';
import { loadOneTimeFeeTypes } from './one-time-fee/one-time-fee-type.seed';
import { seedPackageDuration } from './package-duration/package-duration.seed';
import { loadSessionalFeeTypes } from './sessional-fee/one-time-fee-type.seed';
import { seedLanguageServices } from './sub-categories/sub-categories.seed';
import { seedUserRoles } from './user/user-role.seed';
import { seedPlatforms } from './user/platform.seed';
import { seedUsers } from './user/user.seed';
async function runSeed() {
  const dataSource = await createDataSource;
  //   createDataSource();
  await dataSource.initialize();

  // USERS
  await seedUserRoles(dataSource);
  await seedPlatforms(dataSource);
  await seedUsers(dataSource);
  // USERS

  // // COUNTRIES
  await seedCountries(dataSource);

  await allowedCountries(dataSource);
  // // COUNTRIES

  // // ADMISSION
  await addAdmissionTypes(dataSource);
  // // ADMISSION

  await seedCategories(dataSource);

  await seedLanguageServices(dataSource);

  await loadCurrency(dataSource);

  await seedAssetType(dataSource);

  await loadAirportTransferTypes(dataSource);

  await seedPackageDuration(dataSource);

  await seedAccommodationTypes(dataSource);

  await seedAccommodationRoomTypes(dataSource);

  await seedAccommodationDietTypes(dataSource);

  await seedAccommodationBathroomTypes(dataSource);

  await loadOneTimeFeeTypes(dataSource);

  await loadSessionalFeeTypes(dataSource);

  await dataSource.destroy();
}

runSeed().catch((err) => {
  console.error('❌ Seeding failed', err);
  process.exit(1);
});
