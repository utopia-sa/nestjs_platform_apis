import { FeeTypeEnum } from "./fee-type.enum";


export enum OneTimeFeeNames {
    REGISTRATION_FEE = 'registration fee',
    BOOK_FEE = 'book fee',
    ACCOMMODATION_PLACEMENT_FEE = 'accommodation placement fee'
}

export enum SeasonalFeeNames {
    SUMMER_SUPPLEMENT_FEE = 'summer supplement fee',
    CHRISTMAS_SUPPLEMENT_FEE = 'christmas supplement fee'
}

export enum TravelInsuranceFeeNames {
    TRAVEL_INSURANCE_FEE = 'travel insurance fee'
}

export enum AirportTransferFeeNames {
    ARRIVAL = 'arrival fee',
    DEPARTURE = 'departure fee',
    ARRIVAL_DEPARTURE = 'arrival and departure fee'
}

export enum DiscountNames {
    DISCOUNT = 'discount'
}


export const FEE_NAMES_BY_TYPE: Record<FeeTypeEnum, string[]> = {
    [FeeTypeEnum.ONE_TIME_FEE]: Object.values(OneTimeFeeNames),
    [FeeTypeEnum.SEASONAL_FEE]: Object.values(SeasonalFeeNames),
    [FeeTypeEnum.TRAVEL_INSURANCE_FEE]: Object.values(TravelInsuranceFeeNames),
    [FeeTypeEnum.AIRPORT_TRANSFER_FEE]: Object.values(AirportTransferFeeNames),
    [FeeTypeEnum.DISCOUNT]: Object.values(DiscountNames),
};