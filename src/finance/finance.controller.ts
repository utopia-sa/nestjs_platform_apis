import { Body, Controller, Get, Post } from '@nestjs/common';
import { FinanceService } from './finance.service';
import { ConvertMoneyDto } from './dto/convert-money.dto';

@Controller('finance')
export class FinanceController {
  constructor(private financeService: FinanceService) {}

  @Get('currencies')
  getAllCurrencies() {
    return this.financeService.getCurrencies();
  }

  @Get('currencies/enabled')
  getEnabledCurrencies() {
    return this.financeService.getEnabledCurrencies();
  }

  @Post('convert')
  convertMoney(@Body() convertMoneyDto: ConvertMoneyDto) {
    return this.financeService.convertMoney(convertMoneyDto);
  }
}
