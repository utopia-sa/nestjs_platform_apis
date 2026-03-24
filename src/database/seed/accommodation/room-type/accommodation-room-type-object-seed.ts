import { AccommodationRoomTypeEntity } from '../../../../accommodation/sub-entities/accommodation-room-type.entity';

export const accommodationRoomTypeDataSeed: Partial<AccommodationRoomTypeEntity>[] =
  [
    {
      name: 'None',
      name_ar: 'None',
      description: 'None',
      description_ar: 'None',
      isDefault: true,
      sortNumber: 1,
      iconUrl: undefined,
    },
    {
      name: 'Shared Room',
      name_ar: '⁠غرفة مشتركة',
      description: 'A room for multiple persons',
      description_ar: 'غرفه لعده اشخاص',
      isDefault: false,
      sortNumber: 3,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/room_type/shared_room.png?updatedAt=1767615952964',
    },
    {
      name: 'Single Room',
      name_ar: '⁠غرفة خاصة',
      description: 'A room for one person.',
      description_ar: 'غرفة لشخص واحد.',
      isDefault: false,
      sortNumber: 2,
      iconUrl:
        'https://ik.imagekit.io/utopiallc/SHARED_ASSETS/icons/accommodation/room_type/single_room.png?updatedAt=1767615953034',
    },
  ];
