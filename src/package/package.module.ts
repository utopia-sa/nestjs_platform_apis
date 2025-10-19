import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';

import { packageEntity } from './package.entity';
import { InstituteBranchesEntity } from 'src/institute-branch/institute-branch.entity';
import { ServiceEntity } from 'src/service/service.entity';
import { PackageService } from './package.service';
import { packageController } from './package.controller';
import { PackageDurationPriceEntity } from './package-duration-price.entity';
import { DurationEntity } from 'src/duration/durations.entity';
import { CurrencyEntity } from 'src/finance/currency.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      packageEntity,
      InstituteBranchesEntity,
      ServiceEntity,
      PackageDurationPriceEntity,
      DurationEntity,
      CurrencyEntity,
    ]),
  ],
  providers: [PackageService],
  controllers: [packageController],
})
export class PackageModule {}
