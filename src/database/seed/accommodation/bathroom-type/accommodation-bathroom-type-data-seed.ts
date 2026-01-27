import { AccommodationBathroomTypeEntity } from '../../../../accommodation/sub-entities/accommodation-bathroom-type.entity';

export const accommodationBathroomTypeDataSeed: Partial<AccommodationBathroomTypeEntity>[] =
  [
    {
      name: 'None',
      name_ar: '⁠بدون حمام',
      description: 'None',
      description_ar: 'None',
      isDefault: true,
      sortNumber: 1,
      iconUrl: '',
    },
    {
      name: 'Private Bathroom',
      name_ar: 'حمام خاص',
      description: 'A private bathroom for one person.',
      description_ar: 'حمام خاص لشخص واحد.',
      isDefault: false,
      sortNumber: 2,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/bathroom_type/private_bathroom.png?updatedAt=1767615953023',
      inPackageDescription: 'Private bathroom',
      inPackageDescriptionAr: 'حمام خاص',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/bathroom_type/priv_bathroom.svg',
    },
    {
      name: 'Shared Bathroom',
      name_ar: 'حمام مشترك',
      description: 'A shared bathroom',
      description_ar: 'حمام مشترك',
      isDefault: false,
      sortNumber: 3,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/bathroom_type/shared_bathroom.png?updatedAt=1767615953026',
      inPackageDescription: 'Shared bathroom',
      inPackageDescriptionAr: 'حمام مشترك',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/bathroom_type/priv_bathroom.svg',
    },
  ];
