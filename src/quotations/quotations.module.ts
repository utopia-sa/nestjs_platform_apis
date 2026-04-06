import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuotationEntity } from './quotation.entity';
import { OrderEntity } from '../orders/orders.entity';
import { QuotationsController } from './quotations.controller';
import { QuotationsService } from './quotations.service';
import { QuotationsDetailsService } from './quotation-details.service';

// ── Intermediate detail entities ────────────────────────────────────
import { QuotationCourseDetailEntity } from './entities/quotation-course-detail.entity';
import { QuotationAccommodationDetailEntity } from './entities/quotation-accommodation-detail.entity';
import { QuotationUnderAgeAccDetailEntity } from './entities/quotation-under-age-acc-detail.entity';
import { QuotationAirportDetailEntity } from './entities/quotation-airport-detail.entity';
import { QuotationTravelInsDetailEntity } from './entities/quotation-travel-ins-detail.entity';
import { QuotationSessionalDetailEntity } from './entities/quotation-sessional-detail.entity';
import { QuotationOneTimeDetailEntity } from './entities/quotation-one-time-detail.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      QuotationEntity,
      QuotationCourseDetailEntity,
      QuotationAccommodationDetailEntity,
      QuotationUnderAgeAccDetailEntity,
      QuotationAirportDetailEntity,
      QuotationTravelInsDetailEntity,
      QuotationSessionalDetailEntity,
      QuotationOneTimeDetailEntity,
      OrderEntity,
    ]),
  ],
  controllers: [QuotationsController],
  providers: [QuotationsService, QuotationsDetailsService],
  exports: [QuotationsService],
})
export class QuotationsModule {}
