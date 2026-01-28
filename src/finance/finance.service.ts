import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CurrencyEntity } from './currency.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ConvertMoneyDto } from './dto/convert-money.dto';
import axios from 'axios';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(CurrencyEntity)
    private currencyRepo: Repository<CurrencyEntity>,
  ) {}
  async getCurrencies() {
    return await this.currencyRepo.find();
  }

  async getEnabledCurrencies() {
    return await this.currencyRepo.find({ where: { isEnabled: true } });
  }

  async convertMoney(convertMoneyDto: ConvertMoneyDto) {
    return await this.exchangeRate(convertMoneyDto);
  }

  async exchangeRate(convertMoneyDto: ConvertMoneyDto) {
    const { from, to } = convertMoneyDto;

    const targetCurrencies = await this.currencyRepo.find({
      where: { symbol: In([from, to]) },
    });

    const fromCurrency = targetCurrencies.find((c) => c.symbol === from);
    const toCurrency = targetCurrencies.find((c) => c.symbol === to);

    if (!fromCurrency || !toCurrency) {
      throw new HttpException(`Currency not found`, HttpStatus.NOT_FOUND);
    }
    // Step 1: Get all rates with USD base
    let rate: number = 0;
    try {
      const { data } = await axios.get(
        `https://v6.exchangerate-api.com/v6/e4cab22e0d375f7b8026e7d8/pair/${fromCurrency.symbol}/${toCurrency.symbol}`,
      );
      if (data.result !== 'success') {
        throw new HttpException(
          'Currency rates fetch failed',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
      rate = data.conversion_rate;
    } catch (e) {
      throw new HttpException(
        `Failed To Get conversion rate With Error: ${e.message}`,
        HttpStatus.BAD_REQUEST,
      );
    }
    // return data;

    // console.log(`Rate exchange` + rate);

    // Step: Add margin for SAR conversions
    const marginPercent = 0.05;
    const rateWithMargin = rate * (1 + marginPercent);

    return { from: fromCurrency.id, to: toCurrency.id, rate: rateWithMargin };
    // 4572bc12804bb12854422535067f8b2dc8bb7fe0
  }
}
