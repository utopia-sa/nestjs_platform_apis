import { AirportTransferFeeTypeEntity } from 'src/institute-branch-fee/airport-transfer/air-port-transfer-fee-type.entity';
import { DataSource } from 'typeorm';
import { airportTransferTypesSeed } from './airport-transfer-type-obj';

export async function loadAirportTransferTypes(dataSource: DataSource) {
  const airportTransferTypeRepo = dataSource.getRepository(
    AirportTransferFeeTypeEntity,
  );

  const airportTransferTypeCount = await airportTransferTypeRepo.count();

  if (airportTransferTypeCount > 0) {
    console.log(`Airport Transfer Type Already Exist`);
    return;
  }

  // console.log('Starting Loading Currencies');

  const airportTransferTypeEntities = airportTransferTypeRepo.create(
    airportTransferTypesSeed,
  );

  await airportTransferTypeRepo.save(airportTransferTypeEntities);
}
