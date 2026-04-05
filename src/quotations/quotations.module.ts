import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuotationEntity } from './quotation.entity';
import { QuotationDetailEntity } from './quotation-detail.entity';
import { OrderEntity } from '../orders/orders.entity';
import { QuotationsController } from './quotations.controller';
import { QuotationsService } from './quotations.service';
import { QuotationsDetailsService } from './quotation-details.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      QuotationEntity,
      QuotationDetailEntity,
      OrderEntity,
    ]),
  ],
  controllers: [QuotationsController],
  providers: [QuotationsService,QuotationsDetailsService],
  exports: [QuotationsService],
})
export class QuotationsModule {}
