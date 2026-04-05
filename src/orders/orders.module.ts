import { Module } from '@nestjs/common';
import { OrdersService } from './services/orders.service';
import { OrderCreationService } from './services/order-creation.service';
import { OrdersController } from './orders.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderEntity } from './orders.entity';
import { OrderDetailEntity } from './order-detail.entity';

@Module({
  imports: [TypeOrmModule.forFeature([OrderEntity, OrderDetailEntity])],
  providers: [OrdersService, OrderCreationService],
  controllers: [OrdersController],
})
export class OrdersModule {}
