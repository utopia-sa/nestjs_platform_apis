import { AccommodationTypeEntity } from '../../../../accommodation/sub-entities/accommodation-type.entity';

export const accommodationTypeDataSeed: Partial<AccommodationTypeEntity>[] = [
  {
    name: 'No Accommodation',
    name_ar: 'None',
    description: 'Student arranges own accommodation',
    description_ar: 'None',
    isDefault: true,
    sortNumber: 1,
    iconUrl:
      'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/type/no_accommodation.svg?updatedAt=1767615952998',
    inPackageDescription: '',
    inPackageDescriptionAr: '',
    inPackageIcon: '',
  },
  {
    name: 'Student Residence',
    name_ar: '⁠سكن الطلاب',
    description: 'Independent accommodation (18+)',
    description_ar: 'سكن منفصل',
    isDefault: false,
    sortNumber: 3,
    iconUrl:
      'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/type/student_residence.svg?updatedAt=1767615953057',
    uniqueKey: 'student_residence',
    inPackageDescription: 'Student accommodation',
    inPackageDescriptionAr: 'سكن الطلاب',
    inPackageIcon:
      'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/type/student_resident.svg',
  },
  {
    name: 'HomeStay',
    name_ar: 'السكن العائلي',
    description: 'A family-based stay option',
    description_ar: 'خيار إقامة قائم على الأسرة',
    isDefault: false,
    sortNumber: 2,
    iconUrl:
      'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/type/homestay.svg?updatedAt=1767615953014',
    uniqueKey: 'home_stay',
    inPackageDescription: 'Family housing',
    inPackageDescriptionAr: 'السكن العائلي',
    inPackageIcon:
      'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/type/home-stay.svg',
  },
];
