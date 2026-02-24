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
import { OneTimeFeeController } from './oneTime/one-time-fee.controller';
import { OneTimeFeeService } from './oneTime/one-time-fee.service';
import { OneTimeFeeTypeEntity } from './oneTime/entity/one-time-fee-type.entity';
import { OneTimeFeeEntity } from './oneTime/entity/one-time-fee.entity';
import { SessionalFeeController } from './sessional/sessional-fee.controller';
import { SessionalFeeService } from './sessional/sessional-fee.service';
import { SessionalFeeEntity } from './sessional/entity/sessional-fee.entity';
import { SessionalTypeEntity } from './sessional/entity/sessional-type.entity';
import { IntervalFeeMangerModule } from 'src/interval-fee-manger/interval-fee-manger.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AirportTransferFeeEntity,
      AirportTransferFeeTypeEntity,
      DiscountBranchEntity,

      TravelInsuranceFeeEntity,
      TravelInsuranceEntity,

      OneTimeFeeTypeEntity,
      OneTimeFeeEntity,

      SessionalFeeEntity,
      SessionalTypeEntity,
    ]),

    IntervalFeeMangerModule,
  ],

  providers: [
    AirportTransferFeeService,
    DiscountBranchService,
    TravelInsuranceService,
    OneTimeFeeService,
    SessionalFeeService,
  ],

  controllers: [
    AirportTransferFeeController,
    DiscountBranchController,
    TravelInsuranceController,
    OneTimeFeeController,
    SessionalFeeController,
  ],
})
export class InstituteBranchFeeModule {}
