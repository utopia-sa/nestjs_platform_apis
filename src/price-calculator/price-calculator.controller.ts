import { Body, Controller, Post, ValidationPipe } from '@nestjs/common';
import { PriceCalculatorService } from './price-calculator.service';
import { CalculatePackagePriceDto } from './dto/package/calc-package.dto';

@Controller('calculator')
export class PriceCalculatorController {
  constructor(private priceCalcService: PriceCalculatorService) {}

  @Post('packages/price')
  calcPackage(
    @Body(new ValidationPipe({ whitelist: true }))
    body: CalculatePackagePriceDto,
  ) {
    return this.priceCalcService.calcPackage(body);
  }
}
