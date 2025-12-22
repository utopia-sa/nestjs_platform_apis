// fee-type.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { FeeTypeEntity } from './entities/fee-types.entity';
// import { FeeNameEntity } from './entities/fee-name.entity';

import { AirportTransferFeeController } from './airport-transfer/air-port-transfer-fee.controller';
import { AirportTransferFeeService } from './airport-transfer/air-port-transfer-fee.service';
import { AirportTransferFeeTypeEntity } from './airport-transfer/air-port-transfer-fee-type.entity';
import { AirportTransferFeeEntity } from './airport-transfer/air-port-fee.entity';
import { DiscountBranchController } from './discount/discount-branch.controller';
import { DiscountBranchService } from './discount/discount-branch.service';
import { DiscountBranchEntity } from './discount/discount-branch.entity';
import { TravelInsuranceController } from './travel-insurance/travel-insurance-branch.controller';
import { TravelInsuranceService } from './travel-insurance/travel-insurance-branch.service';
import { TravelInsuranceEntity } from './travel-insurance/travel-insurance.entity';
import { TravelInsuranceFeeEntity } from './travel-insurance/travel-insurance-fee.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AirportTransferFeeEntity,
      AirportTransferFeeTypeEntity,
      DiscountBranchEntity,

      TravelInsuranceFeeEntity,
      TravelInsuranceEntity,
    ]),
  ],

  providers: [
    AirportTransferFeeService,
    DiscountBranchService,
    TravelInsuranceService,
  ],

  controllers: [
    AirportTransferFeeController,
    DiscountBranchController,
    TravelInsuranceController,
  ],
})
export class InstituteBrachFeeModule {}
