import { DataSource } from 'typeorm';
import { sessionalTypeSeed } from './sessional-type-obj';
import { SessionalTypeEntity } from 'src/institute-branch-fee/sessional/entity/sessional-type.entity';

export async function loadSessionalFeeTypes(dataSource: DataSource) {
  const sessionalTypeRepo = dataSource.getRepository(SessionalTypeEntity);

  const sessionalTypeCount = await sessionalTypeRepo.count();

  if (sessionalTypeCount > 0) {
    console.log(`sessional Type Already Exist`);
    return;
  }

  // console.log('Starting Loading Currencies');

  const sessionalTypeEntities = sessionalTypeRepo.create(sessionalTypeSeed);

  await sessionalTypeRepo.save(sessionalTypeEntities);
}
