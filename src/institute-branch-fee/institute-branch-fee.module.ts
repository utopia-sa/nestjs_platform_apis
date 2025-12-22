import { Module } from '@nestjs/common';
import { InstituteBranchFeeService } from './institute-branch-fee.service';
import { InstituteBranchFeeController } from './institute-branch-fee.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OneTimeFeeEntity } from './entities/one-time-fee/one-time-fee.entity';
import { SupplementFeeEntity } from './entities/supplement/supplement-fee.entity';
import { OneTimeFeeTypeEntity } from './entities/one-time-fee/one-time-fee-types.entity';
import { SupplementFeeTypeEntity } from './entities/supplement/supplement-fee-types.entity';
import { AirportTransferFeeController } from './air-port-transfeer-fee/air-port-transfer-fee.controller';
import { AirportTransferFeeService } from './air-port-transfeer-fee/air-port-transfer-fee.service';
import { AirportTransferFeeTypeEntity } from './air-port-transfeer-fee/air-port-transfer-fee-type.entity';
import { AirportTransferFeeEntity } from './air-port-transfeer-fee/air-port-fee.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OneTimeFeeTypeEntity,
      OneTimeFeeEntity,
      //
      SupplementFeeTypeEntity,
      SupplementFeeEntity,
      //

      AirportTransferFeeEntity,
      AirportTransferFeeTypeEntity,
    ]),
  ],

  providers: [InstituteBranchFeeService, AirportTransferFeeService],

  controllers: [InstituteBranchFeeController, AirportTransferFeeController],
})
export class InstituteBranchFeeModule {}
