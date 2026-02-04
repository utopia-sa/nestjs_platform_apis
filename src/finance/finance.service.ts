import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CurrencyEntity } from './currency.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ConvertMoneyDto } from './dto/convert-money.dto';
import axios from 'axios';
import { CurrencyExchangeRateEntity } from './exchange-rate.entity';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(CurrencyEntity)
    private currencyRepo: Repository<CurrencyEntity>,
    @InjectRepository(CurrencyExchangeRateEntity)
    private exchangeRateRepo: Repository<CurrencyExchangeRateEntity>,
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

    // Step 1: Check cache
    // const cacheKey = { fromCurrency, toCurrency };
    const cachedRatePair = await this.exchangeRateRepo.findOne({
      where: {
        fromCurrency: { id: fromCurrency.id },
        toCurrency: { id: toCurrency.id },
      },
    });

    const CACHE_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours
    const nowDate = new Date();

    let rate: number = 0;
    let rateId: string;
    if (
      cachedRatePair &&
      nowDate.getTime() - cachedRatePair.updatedDate.getTime() <
        CACHE_DURATION_MS
    ) {
      rate = cachedRatePair.rate;
      rateId = cachedRatePair.id;
    } else {
      // Step 2: Fetch from API if cache is missing or expired
      try {
        const { data } = await axios.get(
          `https://v6.exchangerate-api.com/v6/5f0839e1f8cc1a7b8985389e/pair/${fromCurrency.symbol}/${toCurrency.symbol}`,
          // https://v6.exchangerate-api.com/v6/5f0839e1f8cc1a7b8985389e/latest/USD
        );
        if (data.result !== 'success') {
          throw new HttpException(
            'Currency rates fetch failed',
            HttpStatus.INTERNAL_SERVER_ERROR,
          );
        }
        rate = data.conversion_rate;

        // Update or create cache
        if (cachedRatePair) {
          cachedRatePair.rate = rate;
          cachedRatePair.updatedDate = nowDate;
          await this.exchangeRateRepo.save(cachedRatePair);
          rateId = cachedRatePair.id;
        } else {
          const newCache = this.exchangeRateRepo.create({
            // ...cacheKey,
            fromCurrency: { id: fromCurrency.id },
            toCurrency: { id: toCurrency.id },
            rate,
            updatedDate: nowDate,
          });
          await this.exchangeRateRepo.save(newCache);
          rateId = newCache.id;
        }
      } catch (e) {
        if (cachedRatePair) {
          // If API fails but we have stale cache, use it as fallback
          rate = cachedRatePair.rate;
          rateId = cachedRatePair.id;
        } else {
          throw new HttpException(
            `Failed To Get conversion rate With Error: ${e.message}`,
            HttpStatus.BAD_REQUEST,
          );
        }
      }
    }

    // Step: Add margin for SAR conversions
    const marginPercent = 0.05;
    const rateWithMargin = rate * (1 + marginPercent);

    return {
      from: fromCurrency.id,
      to: toCurrency.id,
      rate: rateWithMargin,
      rateId: rateId,
    };
  }
}
