import { AirPortFeeTypeEnum } from '../../../institute-branch-fee/airport-transfer/air-port-fee-types.enum';
import { AirportTransferFeeTypeEntity } from '../../../institute-branch-fee/airport-transfer/air-port-transfer-fee-type.entity';

export const airportTransferTypesSeed: Partial<AirportTransferFeeTypeEntity>[] =
  [
    {
      name: 'arrival',
      nameAr: 'الوصول',
      description: 'arrival',
      descriptionAr: '',
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival.svg?updatedAt=1767615953017',
      sortNumber: 1,
      code: AirPortFeeTypeEnum.ARRIVAL,
      inPackageDescription: 'Airport drop-off',
      inPackageDescriptionAr: 'استقبال من المطار',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/airport/airport.svg',
    },
    {
      name: 'departure',
      nameAr: 'المغادره',
      description: 'departure',
      descriptionAr: '',
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/departure.svg?updatedAt=1767615952989',
      sortNumber: 2,
      code: AirPortFeeTypeEnum.DEPARTURE,
      inPackageDescription: 'Airport pickup',
      inPackageDescriptionAr: 'توديع من المطار',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/airport/airport.svg',
    },
    {
      name: 'arrival and departure',
      nameAr: 'الوصول و المغادره',
      description: 'arrival and departure',
      descriptionAr: '',
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival_departure.svg?updatedAt=1767615953024',
      sortNumber: 3,
      code: AirPortFeeTypeEnum.ARRIVAL_DEPARTURE,
      inPackageDescription: 'Airport pick-up and drop-off',
      inPackageDescriptionAr: 'استقبال وتوديع من المطار.',
      inPackageIcon:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/included_in_package/airport/airport.svg',
    },
  ];

// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival.svg?updatedAt=1767615953017
// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/departure.svg?updatedAt=1767615952989
// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival_departure.svg?updatedAt=1767615953024
