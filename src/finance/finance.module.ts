import { Module } from '@nestjs/common';
import { FinanceService } from './finance.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CurrencyEntity } from './currency.entity';
import { FinanceController } from './finance.controller';

@Module({
  imports: [TypeOrmModule.forFeature([CurrencyEntity])],
  providers: [FinanceService],
  controllers: [FinanceController],
})
export class FinanceModule {}
