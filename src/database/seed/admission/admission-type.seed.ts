// import { CategoryEntity } from '../../../../category/category.entity';
// import { admissionTypesArray } from '../../../../category/category.map';
import { CategoryEntity } from '../../../category/category.entity';
import { admissionTypesArray } from '../../../category/category.map';
import { DataSource, Repository } from 'typeorm';
// import { admissionTypesArray } from './admission-type.array';

export async function addAdmissionTypes(dataSource: DataSource) {
  const admissionTypeRepo = dataSource.getRepository(CategoryEntity);

  const admissionRecords = await getAdmissionTypeRecords(admissionTypeRepo);

  const existingIds = admissionRecords.map((record) => record.id);

  // Insert new records
  const newRecords = createNewAdmissionEntities(existingIds, admissionTypeRepo);

  // Delete records not in the array

  const deletedRecords = deleteAdmissionRecords(admissionRecords);

  if (newRecords.length > 0 || deletedRecords.length > 0) {
    const combinedRecords: CategoryEntity[] = [];
    combinedRecords.push(...newRecords);
    combinedRecords.push(...deletedRecords);
    await admissionTypeRepo.save(combinedRecords);
  }
}

async function getAdmissionTypeRecords(
  admissionTypeRepo: Repository<CategoryEntity>,
) {
  return await admissionTypeRepo.find();
}

function createNewAdmissionEntities(
  existingIds: string[],
  admissionTypeRepo: Repository<CategoryEntity>,
) {
  const admissionTypeEntity: CategoryEntity[] = [];
  for (const type of admissionTypesArray) {
    if (type.id) {
      if (!existingIds.includes(type.id)) {
        const newAdmissionType = admissionTypeRepo.create(type);
        admissionTypeEntity.push(newAdmissionType);
        //   await admissionTypeRepo.save(newAdmissionType);
      }
    }
  }

  return admissionTypeEntity;
}

function deleteAdmissionRecords(
  // trustedTypes: CategoryEntity[],
  admissionRecords: CategoryEntity[],
) {
  const removedEntities: CategoryEntity[] = [];
  for (const record of admissionRecords) {
    if (!admissionTypesArray.some((type) => type.id === record.id)) {
      // await admissionTypeRepo.remove(record);
      record.deletedDate = new Date();
      removedEntities.push(record); // Store the deleted record
    }
  }
  return removedEntities;
}
