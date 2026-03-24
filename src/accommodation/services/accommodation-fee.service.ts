import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { AccommodationFeeEntity } from '../accommodation-fee.entity';
import { CreateAccommodationFeeDto } from '../dto/create-accommodation-fee.dto';
import { UpdateAccommodationFeeDto } from '../dto/update-accommodation-fee.dto';
import { AccommodationEntity } from '../accommodation.entity';
import { IntervalFeeMangerService } from '../../interval-fee-manger/interval-fee-manger.service';
import { areIntervalWeekValid } from '../../utils/check-interval-week.util';

/**
 * Handles all accommodation fee operations:
 * creating, updating, splitting, and managing interval-based fees.
 */
@Injectable()
export class AccommodationFeeService {
  constructor(
    @InjectRepository(AccommodationFeeEntity)
    private readonly feeRepo: Repository<AccommodationFeeEntity>,

    private readonly intervalFeeManger: IntervalFeeMangerService,
  ) {}

  createFeeEntities(
    fees: CreateAccommodationFeeDto[],
  ): AccommodationFeeEntity[] {
    return fees.map((fee) =>
      this.feeRepo.create({
        ...fee,
        currency: { id: fee.currencyId },
      }),
    );
  }

  splitFeesToExistAndNotExist(fees: UpdateAccommodationFeeDto[]) {
    const newFees: UpdateAccommodationFeeDto[] = [];
    const existingFeesToBeUpdated: UpdateAccommodationFeeDto[] = [];

    for (const fee of fees) {
      if (!fee.id) {
        newFees.push(fee);
      } else {
        existingFeesToBeUpdated.push(fee);
      }
    }

    return { newFees, existingFeesToBeUpdated };
  }

  handleCreatingFees(
    newFees: UpdateAccommodationFeeDto[],
  ): AccommodationFeeEntity[] {
    const entities: AccommodationFeeEntity[] = [];

    for (const fee of newFees) {
      const dtoInstance = plainToInstance(CreateAccommodationFeeDto, fee);
      const errors = validateSync(dtoInstance);
      if (errors.length > 0) {
        const messages = errors.flatMap((e) =>
          Object.values(e.constraints || {}),
        );
        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }

      entities.push(
        this.feeRepo.create({
          ...fee,
          currency: { id: fee.currencyId },
        }),
      );
    }

    return entities;
  }

  handleUpdatingFees(
    updateFees: UpdateAccommodationFeeDto[],
    existingFees: AccommodationFeeEntity[],
  ) {
    const updatedRecords: AccommodationFeeEntity[] = [];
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

  handleAccommodationFees(
    fees: UpdateAccommodationFeeDto[],
    accommodationEntity: AccommodationEntity,
  ): AccommodationFeeEntity[] {
    if (!areIntervalWeekValid(fees)) {
      throw new HttpException(
        'Accommodation fee intervals overlap or are invalid',
        HttpStatus.BAD_REQUEST,
      );
    }

    const { newFees, existingFeesToBeUpdated } =
      this.splitFeesToExistAndNotExist(fees);

    const createdFees = this.handleCreatingFees(newFees);

    const notTouchedFeesCopy: AccommodationFeeEntity[] = [];
    const updatedRecordsCopy: AccommodationFeeEntity[] = [];

    if (accommodationEntity.id) {
      const { notTouchedFees, updatedRecords } = this.handleUpdatingFees(
        existingFeesToBeUpdated,
        accommodationEntity.fees,
      );
      notTouchedFeesCopy.push(...notTouchedFees);
      updatedRecordsCopy.push(...updatedRecords);
    }

    return [...createdFees, ...updatedRecordsCopy, ...notTouchedFeesCopy];
  }

  /**
   * Prepares an updated fees array using the interval fee manager,
   * validates each DTO, and returns TypeORM-ready entities.
   */
  prepareUpdatedFees(
    updatedFeeDtos: UpdateAccommodationFeeDto[] | undefined,
    existingFees: AccommodationFeeEntity[],
  ): AccommodationFeeEntity[] {
    const existingAsDto: UpdateAccommodationFeeDto[] = existingFees.map(
      (fee) => ({
        ...fee,
        currencyId: fee.currency?.id,
      }),
    );

    const feeDtoArray = this.intervalFeeManger.prepareIntervalFees(
      updatedFeeDtos,
      existingAsDto,
    );

    for (const dto of feeDtoArray) {
      if (dto.deletedDate) continue;
      dto.currencyId = dto.currency?.id;

      const errors = validateSync(
        plainToInstance(UpdateAccommodationFeeDto, dto),
      );
      if (errors.length > 0) {
        const messages = errors.flatMap((e) =>
          Object.values(e.constraints ?? {}),
        );
        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }
    }

    return feeDtoArray.map((dto) =>
      this.feeRepo.create({
        ...dto,
        currency: { id: dto.currency?.id },
      }),
    );
  }
}
