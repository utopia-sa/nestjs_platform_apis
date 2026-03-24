import { AccommodationDietTypeEntity } from '../../../../accommodation/sub-entities/accommodation-diet-type.entity';

export const accommodationDietTypeDataSeed: Partial<AccommodationDietTypeEntity>[] =
  [
    {
      name: 'None',
      name_ar: '⁠بدون وجبات',
      description: 'None',
      description_ar: 'None',
      isDefault: true,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/diet_type/no_diet.png?updatedAt=1767615952966',
      sortNumber: 1,
      inPackageDescription: '',
      inPackageDescriptionAr: '',
      inPackageIcon: '',
    },
    {
      name: 'Half Board',
      name_ar: '⁠شامل وجبة الافطار والعشاء',
      description: 'breakfast and dinner',
      description_ar: 'هاف بورد شامل وجبتين فطار و عشاء',
      isDefault: false,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/diet_type/halfboard_diet.png?updatedAt=1767615953022',
      sortNumber: 3,
      inPackageDescription: 'Includes breakfast and dinner.',
      inPackageDescriptionAr: 'شامل وجبتي الافطار والعشاء',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/diet_type/half_board.svg',
    },
    {
      name: 'Breakfast Only',
      name_ar: '⁠شامل وجبة الافطار فقط',
      description: 'breakfast only meal',
      description_ar: 'وجبه فطار فقط',
      isDefault: false,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/diet_type/breakfast_diet.png?updatedAt=1767615953009',
      sortNumber: 2,
      inPackageDescription: 'Breakfast included',
      inPackageDescriptionAr: '⁠شامل وجبة الافطار',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/diet_type/breakfast_only.png',
    },
    {
      name: 'Full Board (All Meals)',
      name_ar: '⁠شامل جميع الوجبات',
      description: 'full board all meals',
      description_ar: 'جميع الوجبات',
      isDefault: false,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/diet_type/fullboard_diet.png?updatedAt=1767615952972',
      sortNumber: 4,
      inPackageDescription: 'All meals included.',
      inPackageDescriptionAr: 'شامل جميع الوجبات',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/accommodation/diet_type/all_meals.svg',
    },
  ];
