import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { OrderEntity } from './orders.entity';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { CreatePackageOrderDto } from './dto/create-package-order.dto';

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
    // console.log(createPackageOrderDto);
    // const { id } = userInfo;
    const {
      packageContainer,
      course,
      duration,

      accommodation,
      travelInsurance,
      airport,

      sessional,
      oneTime,
      ...directInfo
    } = createPackageOrderDto;

    const { courseId, courseFeeId, ...courseInfo } = course;
    const { ...durationNumberOfWeeks } = duration;

    const orderEntity = this.orderRepo.create({
      ...directInfo,
      user: { id: userInfo.id },
      package: packageContainer?.packageId
        ? { id: packageContainer?.packageId }
        : undefined,
      // ...duration,

      // START Course
      course: { id: courseId },
      courseFee: { id: courseFeeId },
      ...courseInfo,
      // End Course

      // START DURATION
      // packageDuration: { id: durationId },
      ...durationNumberOfWeeks,
      // END DURATION

      // Start Accommodation
      accommodation: accommodation
        ? { id: accommodation.accommodationId }
        : undefined,
      accommodationFeeAmount: accommodation
        ? accommodation.accommodationFeeAmount
        : undefined,
      // END Accommodation

      // START Airport
      airportFee: airport ? { id: airport.airportFeeId } : undefined,
      airportFeeAmount: airport ? airport.airportFeeAmount : undefined,
      // END Airport

      // Start Travel Insurance
      travelInsuranceFee: travelInsurance
        ? { id: travelInsurance.travelInsuranceFeeId }
        : undefined,
      travelInsuranceFeeAmount: travelInsurance
        ? travelInsurance.travelInsuranceFeeAmount
        : undefined,
      // END Travel Insurance

      sessionalFees: sessional?.sessionalFeeIds?.map((o) => ({ id: o })),
      sessionalFeeAmount: sessional ? sessional.sessionalFeeAmount : undefined,

      oneTimeFees: oneTime?.oneTimeFeeIds?.map((o) => ({ id: o })),
      oneTimeFeesTotalAmount: oneTime ? oneTime.oneTimeFeeAmount : undefined,
    });

    console.log(orderEntity);

    return await this.orderRepo.save(orderEntity);
  }
}
