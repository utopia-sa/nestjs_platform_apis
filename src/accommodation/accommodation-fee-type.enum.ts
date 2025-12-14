export enum AccommodationFeeTypeEnum {
  STANDARD = 'standard',
  PLACEMENT = 'placement',
  DEPOSIT = 'deposit',
}

export enum AccommodationFeeTypeArEnum {
  STANDARD = 'قياسي',
  PLACEMENT = 'تسكين',
  DEPOSIT = 'إيداع',
}

// ...existing enum...

export const AccommodationFeeTypeArMap: Record<
  AccommodationFeeTypeEnum,
  string
> = {
  [AccommodationFeeTypeEnum.STANDARD]: AccommodationFeeTypeArEnum.STANDARD,
  [AccommodationFeeTypeEnum.PLACEMENT]: AccommodationFeeTypeArEnum.PLACEMENT,
  [AccommodationFeeTypeEnum.DEPOSIT]: AccommodationFeeTypeArEnum.DEPOSIT,
};
