import { DataSource } from 'typeorm';
import { sessionalTypeSeed } from './sessional-type-obj';
import { SessionalTypeEntity } from '../../../institute-branch-fee/sessional/entity/sessional-type.entity';

export async function loadSessionalFeeTypes(dataSource: DataSource) {
  const sessionalTypeRepo = dataSource.getRepository(SessionalTypeEntity);

  const sessionalTypeCount = await sessionalTypeRepo.count();

  if (sessionalTypeCount > 0) {
    return;
  }

  const sessionalTypeEntities = sessionalTypeRepo.create(sessionalTypeSeed);

  await sessionalTypeRepo.save(sessionalTypeEntities);
}
