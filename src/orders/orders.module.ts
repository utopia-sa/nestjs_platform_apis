import { Module } from '@nestjs/common';
import { OrdersService } from './services/orders.service';
import { OrderCreationService } from './services/order-creation.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from './orders.entity';

// ── Intermediate detail entities ────────────────────────────────────
import { OrderCourseDetailEntity } from './entities/order-course-detail.entity';
import { OrderAccommodationDetailEntity } from './entities/order-accommodation-detail.entity';
import { OrderUnderAgeAccDetailEntity } from './entities/order-under-age-acc-detail.entity';
import { OrderAirportDetailEntity } from './entities/order-airport-detail.entity';
import { OrderTravelInsDetailEntity } from './entities/order-travel-ins-detail.entity';
import { OrderSessionalDetailEntity } from './entities/order-sessional-detail.entity';
import { OrderOneTimeDetailEntity } from './entities/order-one-time-detail.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      OrderEntity,
      OrderCourseDetailEntity,
      OrderAccommodationDetailEntity,
      OrderUnderAgeAccDetailEntity,
      OrderAirportDetailEntity,
      OrderTravelInsDetailEntity,
      OrderSessionalDetailEntity,
      OrderOneTimeDetailEntity,
    ]),
  ],
  providers: [OrdersService, OrderCreationService],
  controllers: [OrdersController],
})
export class OrdersModule {}
