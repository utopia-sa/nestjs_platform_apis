import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CalculatePackagePriceDto } from './dto/package/calc-package.dto';
import { PackageEntity } from 'src/package/entities/package.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CourseEntity } from 'src/course/course.entity';
import { CourseFeeEntity } from 'src/course/course-fee.entity';

@Injectable()
export class PriceCalculatorService {
  constructor(
    @InjectRepository(PackageEntity)
    private packageRepository: Repository<PackageEntity>,
  ) {}
  async calcPackage(body: CalculatePackagePriceDto) {
    const { packageId, expectedDuration } = body;

    const packageRecord = await this.packageRepository.findOne({
      where: { id: packageId },
      relations: {
        course: {
          fees: { currency: true },
          instituteBranch: {
            oneTimeFees: { currency: true },
            sessionalFee: { currency: true },
          },
        },
      },
    });

    if (!packageRecord) {
      throw new HttpException(
        `i can't find this package`,
        HttpStatus.NOT_FOUND,
      );
    }

    const courseCost = this.calcCourseCost(
      packageRecord.course,
      expectedDuration,
    );
  }

  calcCourseCost(course: CourseEntity, customerDuration: number) {
    const range = this.findCostDuration(course.fees, customerDuration);

    if (!range) {
      throw new HttpException(
        `No Range Founded for this Duration`,
        HttpStatus.CONFLICT,
      );
    }

    return range.amount * customerDuration;
  }

  findCostDuration(fees: CourseFeeEntity[], customerDuration: number) {
    const fee = fees.find(
      (fee) =>
        fee.fromWeeks <= customerDuration && fee.toWeeks >= customerDuration,
    );

    return fee;
  }

  calcInstituteFees() {}

  calcOneTimeFees() {}
}
