import createDataSource from '../typeorm.config';
import { seedCountries } from './contries.seed';
async function runSeed() {
  const dataSource = await createDataSource;
  //   createDataSource();
  await dataSource.initialize();

  console.log('🌱 Running seeds...');

  await seedCountries(dataSource);
  //   await seedUsers(dataSource);

  console.log('✅ Seeding complete');

  await dataSource.destroy();
}

runSeed().catch((err) => {
  console.error('❌ Seeding failed', err);
  process.exit(1);
});
