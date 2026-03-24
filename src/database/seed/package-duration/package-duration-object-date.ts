import { PackageDurationEntity } from '../../../package/entities/package-duration.entity';

export const packageDurationSeedData: Partial<PackageDurationEntity>[] = [
  { name: '4 Weeks', nameAr: '٤ اسابيع', fromWeek: 1, toWeek: 4 },
  { name: '8 Weeks', nameAr: '٨ اسابيع', fromWeek: 5, toWeek: 8 },
  { name: '12 Weeks', nameAr: '١٢ اسبوع', fromWeek: 9, toWeek: 12 },
  { name: '16 Weeks', nameAr: '١٦ اسبوع', fromWeek: 13, toWeek: 16 },
  { name: '24 Weeks', nameAr: '٢٤ اسبوع', fromWeek: 17, toWeek: 20 },
];
