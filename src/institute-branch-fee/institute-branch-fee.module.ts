// fee-type.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { FeeTypeEntity } from './entities/fee-types.entity';
// import { FeeNameEntity } from './entities/fee-name.entity';

import { AirportTransferFeeController } from './air-port-transfer-fee/air-port-transfer-fee.controller';
import { AirportTransferFeeService } from './air-port-transfer-fee/air-port-transfer-fee.service';
import { AirportTransferFeeTypeEntity } from './air-port-transfer-fee/air-port-transfer-fee-type.entity';
import { AirportTransferFeeEntity } from './air-port-transfer-fee/air-port-fee.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      AirportTransferFeeEntity,
      AirportTransferFeeTypeEntity,
    ]),
  ],

  providers: [AirportTransferFeeService],

  controllers: [AirportTransferFeeController],
})
export class InstituteBrachFeeModule {}
