import { Injectable } from '@nestjs/common';
import { CreatePackageOrderDto } from './dto/create-order-package.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { OrderEntity } from './orders.entity';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(OrderEntity)
    private orderRepo: Repository<OrderEntity>,
  ) {}

  async createPackageOrderDto(
    userInfo: JwtPayload,
    createPackageOrderDto: CreatePackageOrderDto,
  ) {
    console.log(createPackageOrderDto);
    const { packageId, ...orderInfo } = createPackageOrderDto;
    const orderEntity = this.orderRepo.create({
      package: { id: packageId },
      user: { id: userInfo.id },
      ...orderInfo,
    });

    return await this.orderRepo.save(orderEntity);
  }
}
