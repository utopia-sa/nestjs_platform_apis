import { Module } from '@nestjs/common';
import { PriceCalculatorService } from './price-calculator.service';
import { PriceCalculatorController } from './price-calculator.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PackageEntity } from 'src/package/entities/package.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PackageEntity])],
  providers: [PriceCalculatorService],
  controllers: [PriceCalculatorController],
})
export class PriceCalculatorModule {}
