import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CourseFeeEntity } from '../course-fee.entity';
import { CreateCourseFeeDto } from '../dto/create-course-fee.dto';
import { UpdateCourseFeeDto } from '../dto/update-course-fee.dto';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';

/**
 * Handles all logic for course fees validation, updating, and entity creation.
 */
@Injectable()
export class CourseFeeService {
  constructor(
    @InjectRepository(CourseFeeEntity)
    private readonly courseFeeRepo: Repository<CourseFeeEntity>,
  ) {}

  createCourseFeeEntities(fees: CreateCourseFeeDto[], courseId?: string) {
    const courseFees: CourseFeeEntity[] = [];

    for (const fee of fees) {
      const feeEntity = this.courseFeeRepo.create({
        ...fee,
        currency: { id: fee.currencyId },
        course: courseId ? { id: courseId } : undefined,
      });
      courseFees.push(feeEntity);
    }
    return courseFees;
  }

  handleDeletingFees(deletedFeeRecords: CourseFeeEntity[]) {
    const deletedFeesEntities: CourseFeeEntity[] = [];

    for (const deletedFee of deletedFeeRecords) {
      deletedFee.deletedDate = new Date();
      deletedFeesEntities.push(deletedFee);
    }

    return deletedFeesEntities;
  }

  handleUpdatingFees(
    updateFees: UpdateCourseFeeDto[],
    existingFees: CourseFeeEntity[],
  ) {
    const updatedRecords: CourseFeeEntity[] = [];
    const existingFeesMap = new Map(existingFees.map((fee) => [fee.id, fee]));

    for (const updateFee of updateFees) {
      if (updateFee.id) {
        const updatedFee = existingFeesMap.get(updateFee.id);
        if (updatedFee) {
          Object.assign(updatedFee, updateFee);
          updatedRecords.push({
            ...updatedFee,
            ...(updatedFee.currency ? { currency: updatedFee.currency } : {}),
          });
          existingFeesMap.delete(updateFee.id);
        }
      }
    }
    const notTouchedFees = Array.from(existingFeesMap.values());
    return { notTouchedFees, updatedRecords };
  }

  handleCreatingFees(newFees: UpdateCourseFeeDto[]) {
    const newFeesEntities: CourseFeeEntity[] = [];
    for (const fee of newFees) {
      const dtoInstance = plainToInstance(CreateCourseFeeDto, fee);
      const errors = validateSync(dtoInstance);
      if (errors.length > 0) {
        const messages = errors
          .map((error) => Object.values(error.constraints || {}))
          .flat();

        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }

      newFeesEntities.push(
        this.courseFeeRepo.create({
          ...fee,
          currency: { id: fee.currencyId },
        }),
      );
    }
    return newFeesEntities;
  }

  splitFeesToExistAndNotExist(fees: UpdateCourseFeeDto[]) {
    const newFees: UpdateCourseFeeDto[] = [];
    const existingFees: UpdateCourseFeeDto[] = [];
    for (const fee of fees) {
      if (!fee.id) {
        newFees.push(fee);
      } else {
        existingFees.push(fee);
      }
    }

    return { newFees, existingFees };
  }

  checkPricesDiscount(
    discountPercentage: number | undefined,
    discountAmount: number | undefined,
  ) {
    if (discountPercentage !== undefined && discountAmount !== undefined) {
      throw new Error(
        'Provide only one of: discountPercentage or discountAmount.',
      );
    }
  }
}
