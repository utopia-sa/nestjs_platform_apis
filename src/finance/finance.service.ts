import { Injectable } from '@nestjs/common';
import { CurrencyEntity } from './currency.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(CurrencyEntity)
    private packageRepo: Repository<CurrencyEntity>,
  ) {}
  async getCurrencies() {
    return await this.packageRepo.find();
  }
}
