import { Module } from '@nestjs/common';
import { IntervalFeeMangerService } from './interval-fee-manger.service';

@Module({
  providers: [IntervalFeeMangerService],
  exports: [IntervalFeeMangerService], // So you can inject in other modules!
})
export class IntervalFeeMangerModule {}
