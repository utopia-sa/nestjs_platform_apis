import { AirPortFeeTypeEnum } from 'src/institute-branch-fee/airport-transfer/air-port-fee-types.enum';
import { AirportTransferFeeTypeEntity } from 'src/institute-branch-fee/airport-transfer/air-port-transfer-fee-type.entity';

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
    },
  ];

// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival.svg?updatedAt=1767615953017
// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/departure.svg?updatedAt=1767615952989
// -- https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/airport-fee/arrival_departure.svg?updatedAt=1767615953024
