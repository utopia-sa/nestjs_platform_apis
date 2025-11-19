import { DeepPartial } from 'typeorm';
import { CategoryEntity } from './category.entity';

export const admissionTypesArray: DeepPartial<CategoryEntity>[] = [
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
