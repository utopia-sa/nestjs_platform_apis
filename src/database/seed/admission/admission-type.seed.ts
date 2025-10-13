import { AdmissionTypeEntity } from 'src/landing/admission.entity';
import { DataSource, DeepPartial, Repository } from 'typeorm';
// import { admissionTypesArray } from './admission-type.array';

export const admissionTypesArray: DeepPartial<AdmissionTypeEntity>[] = [
  {
    id: 'e181b3d4-3141-444f-80b1-43d903834112',
    name: 'Language Admission',
    nameAr: 'قبول لغه',
  },
  {
    id: '4019f6b2-037a-4ccc-bf0f-b79cb3ab7b7b',
    name: 'University Admission',
    nameAr: 'قبول الجامعة',
  },
];

export async function addAdmissionTypes(dataSource: DataSource) {
  const admissionTypeRepo = dataSource.getRepository(AdmissionTypeEntity);

  const admissionRecords = await getAdmissionTypeRecords(admissionTypeRepo);

  const existingIds = admissionRecords.map((record) => record.id);

  // Insert new records
  const newRecords = createNewAdmissionEntities(existingIds, admissionTypeRepo);
  // Delete records not in the array
  const deletedRecords = deleteAdmissionRecords(admissionRecords);

  if (newRecords.length > 0 || deletedRecords.length > 0) {
    const combinedRecords: AdmissionTypeEntity[] = [];
    combinedRecords.push(...newRecords);
    combinedRecords.push(...deletedRecords);
    await admissionTypeRepo.save(combinedRecords);
  }
}

async function getAdmissionTypeRecords(
  admissionTypeRepo: Repository<AdmissionTypeEntity>,
) {
  return await admissionTypeRepo.find();
}

function createNewAdmissionEntities(
  existingIds: string[],
  admissionTypeRepo: Repository<AdmissionTypeEntity>,
) {
  const admissionTypeEntity: AdmissionTypeEntity[] = [];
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
  // trustedTypes: AdmissionTypeEntity[],
  admissionRecords: AdmissionTypeEntity[],
) {
  const removedEntities: AdmissionTypeEntity[] = [];
  for (const record of admissionRecords) {
    if (!admissionTypesArray.some((type) => type.id === record.id)) {
      // await admissionTypeRepo.remove(record);
      record.deletedDate = new Date();
      removedEntities.push(record); // Store the deleted record
    }
  }
  return removedEntities;
}
