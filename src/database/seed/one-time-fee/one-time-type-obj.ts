import { OneTimeFeeTypeEntity } from '../../../institute-branch-fee/oneTime/entity/one-time-fee-type.entity';
import { OneTimeFeeTypeEnum } from '../../../institute-branch-fee/oneTime/one-time-type.enum';

export const oneTimeFeeTypeSeed: Partial<OneTimeFeeTypeEntity>[] = [
  {
    name: 'Registration Fee',
    code: OneTimeFeeTypeEnum.REGISTRATION,
    nameAr: 'رسوم التسجيل',
    description: 'test',
    descriptionAr: '',
  },
  {
    name: 'Book Fee',
    code: OneTimeFeeTypeEnum.BOOK,
    nameAr: 'رسوم الكتب',
    description: 'test',
    descriptionAr: '',
  },
  {
    name: 'Placement Fee',
    code: OneTimeFeeTypeEnum.ACCOMMODATION_PLACEMENT,
    nameAr: 'رسوم التسكين',
    description: 'test',
    descriptionAr: '',
  },
];

// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival.svg?updatedAt=1767615953017
// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/departure.svg?updatedAt=1767615952989
// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival_departure.svg?updatedAt=1767615953024
