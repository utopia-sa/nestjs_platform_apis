import { Module } from '@nestjs/common';
import { PriceCalculatorService } from './price-calculator.service';
import { PriceCalculatorController } from './price-calculator.controller';

@Module({
  providers: [PriceCalculatorService],
  controllers: [PriceCalculatorController]
})
export class PriceCalculatorModule {}
