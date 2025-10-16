import { Controller, Get } from '@nestjs/common';
import { FinanceService } from './finance.service';

@Controller('finance')
export class FinanceController {
  constructor(private financeService: FinanceService) {}

  @Get('currencies')
  getAllCurrencies() {
    return this.financeService.getCurrencies();
  }
}
