import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { Repository } from 'typeorm';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';
import { CreateBathroomTypeDto } from './dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from './dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from './dto/sub-types/create-accommodation-type.dto';
import { AccommodationEntity } from './accommodation.entity';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { AccommodationDietTypeEntity } from './sub-entities/accommodation-diet-type.entity';
import { CreateDietTypeDto } from './dto/sub-types/create-diet-type.dto';

import { AccommodationFeeEntity } from './accommodation-fee.entity';
import { CreateAccommodationFeeDto } from './dto/create-accommodation-fee.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { areIntervalWeekValid } from 'src/utils/check-interval-week.util';
import { UpdateAccommodationFeeDto } from './dto/update-accommodation-fee.dto';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { UpdateAccommodationDto } from './dto/update-accommodation.dto';
import { IntervalFeeMangerService } from 'src/interval-fee-manger/interval-fee-manger.service';

@Injectable()
export class AccommodationService {
  constructor(
    @InjectRepository(AccommodationDietTypeEntity)
    private accommodationDietTypeRepo: Repository<AccommodationDietTypeEntity>,

    @InjectRepository(AccommodationBathroomTypeEntity)
    private accommodationBathroomTypeRepo: Repository<AccommodationBathroomTypeEntity>,

    @InjectRepository(AccommodationRoomTypeEntity)
    private accommodationRoomTypeRepo: Repository<AccommodationRoomTypeEntity>,

    @InjectRepository(AccommodationTypeEntity)
    private accommodationTypeRepo: Repository<AccommodationTypeEntity>,

    // @InjectRepository(AccommodationFeeTypeEntity)
    // private accommodationFeeTypeRepo: Repository<AccommodationFeeTypeEntity>,

    @InjectRepository(AccommodationFeeEntity)
    private accommodationFeeRepo: Repository<AccommodationFeeEntity>,

    @InjectRepository(AccommodationEntity)
    private accommodationRepo: Repository<AccommodationEntity>,

    private intervalFeeManger: IntervalFeeMangerService,
  ) {}

  // Diet Func
  async getDietTypes(isDefault?: boolean) {
    return await this.accommodationDietTypeRepo.find({
      where: { isDefault: isDefault },
    });
  }

  async createDietType(createDietTypeDto: CreateDietTypeDto) {
    const isDietTypeExist = await this.accommodationDietTypeRepo.exists({
      where: { name: createDietTypeDto.name },
    });
    if (isDietTypeExist) {
      throw new HttpException(
        'Diet Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return await this.accommodationDietTypeRepo.save(createDietTypeDto);
  }
  // End Diet Func

  // Bathroom Func
  async getBathroomTypes(isDefault?: boolean) {
    return await this.accommodationBathroomTypeRepo.find({
      where: { isDefault: isDefault },
    });
  }

  async createBathroomType(createBathroomType: CreateBathroomTypeDto) {
    const isBathroomTypeExist = await this.accommodationBathroomTypeRepo.exists(
      {
        where: { name: createBathroomType.name },
      },
    );
    if (isBathroomTypeExist) {
      throw new HttpException(
        'Bathroom Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return await this.accommodationBathroomTypeRepo.save(createBathroomType);
  }
  // End Bathroom Func

  // ROOM Func
  async getRoomType(isDefault?: boolean) {
    return await this.accommodationRoomTypeRepo.find({
      where: { isDefault: isDefault },
    });
  }

  async createRoomType(createRoomTypeDto: CreateRoomTypeDto) {
    const isRoomTypeExist = await this.accommodationRoomTypeRepo.exists({
      where: { name: createRoomTypeDto.name },
    });
    if (isRoomTypeExist) {
      throw new HttpException(
        'Room Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }

    return await this.accommodationRoomTypeRepo.save(createRoomTypeDto);
  }

  // END ROOM Func

  // accommodation Type FUN
  async getAccommodationType(isDefault?: boolean) {
    return await this.accommodationTypeRepo.find({
      where: { isDefault: isDefault },
      order: { sortNumber: 'ASC' },
    });
  }

  async createAccommodationType(accommodationTypeDto: AccommodationTypeDto) {
    const isAccommodationTypeExist = await this.accommodationTypeRepo.exists({
      where: { name: accommodationTypeDto.name },
    });
    if (isAccommodationTypeExist) {
      throw new HttpException(
        'Accommodation Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.accommodationTypeRepo.save(accommodationTypeDto);
  }

  // END accommodation Type FUN

  // accommodation Fee Type FUN
  // async getAccommodationFeeType() {
  //   return await this.accommodationFeeTypeRepo.find();
  // }

  // async createAccommodationFeeType(
  //   accommodationTypeFeeDto: CreateAccommodationFeeTypeDto,
  // ) {
  //   return this.accommodationFeeTypeRepo.save(accommodationTypeFeeDto);
  // }

  // END accommodation Type FUN

  async getAccommodationOfInstitute(
    instituteBranchId: string,
    limit: number,
    offset: number,
    visibility?: boolean, // added
  ) {
    const [items, total] = await this.accommodationRepo.findAndCount({
      where: {
        instituteBranch: { id: instituteBranchId },
        visibility: visibility,
      },
      relations: {
        accommodationType: true,
        roomType: true,
        bathroomType: true,
        instituteBranch: true,
        dietType: true,
        fees: { currency: true },
        depositFee: { currency: true },
        underAgeSupplementFee: { currency: true },
      },
      order: { accommodationType: { sortNumber: 'ASC' } },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getAccommodationById(accommodationId: string) {
    if (!accommodationId)
      throw new HttpException(
        'accommodation Id Not Found',
        HttpStatus.NOT_FOUND,
      );
    return await this.accommodationRepo.findOne({
      where: { id: accommodationId },
      relations: {
        accommodationType: true,
        roomType: true,
        bathroomType: true,
        instituteBranch: true,
        dietType: true,
        fees: { currency: true },
        // depositFee: true,
        // fees: { currency: true },
        depositFee: { currency: true },
        underAgeSupplementFee: { currency: true },
      },
    });
  }

  async createAccommodation(createAccommodationDto: CreateAccommodationDto) {
    const {
      roomTypeId,
      bathroomTypeId,
      instituteBranchId,
      accommodationTypeId,
      dietTypeId,
      fees,
      depositFee,
      underAgeSupplementFee,
    } = createAccommodationDto;

    const isRoomIdValid = await this.accommodationRoomTypeRepo.exists({
      where: { id: roomTypeId },
    });

    if (!isRoomIdValid) {
      throw new HttpException('Room Type Not Exist', HttpStatus.NOT_FOUND);
    }

    const isBathroomIdValid = await this.accommodationBathroomTypeRepo.exists({
      where: { id: bathroomTypeId },
    });

    if (!isBathroomIdValid) {
      throw new HttpException('Bathroom Type Not Exist', HttpStatus.NOT_FOUND);
    }

    const isAccommodationTypeExist = await this.accommodationTypeRepo.exists({
      where: { id: accommodationTypeId },
    });

    if (!isAccommodationTypeExist) {
      throw new HttpException(
        'Accommodation Type Not Exist',
        HttpStatus.NOT_FOUND,
      );
    }

    const feesEntity: AccommodationFeeEntity[] = [];

    if (fees) {
      feesEntity.push(...this.createAccommodationFees(fees));
    }

    const accommodationEntity = this.accommodationRepo.create({
      ...createAccommodationDto,
      bathroomType: { id: bathroomTypeId },
      roomType: { id: roomTypeId },
      instituteBranch: { id: instituteBranchId },
      accommodationType: { id: accommodationTypeId },
      dietType: { id: dietTypeId },
      fees: feesEntity ? feesEntity : [],
      depositFee: depositFee
        ? {
            amount: depositFee.amount,
            currency: { id: depositFee.currencyId },
          }
        : undefined,

      underAgeSupplementFee: underAgeSupplementFee
        ? {
            amount: underAgeSupplementFee.amount,
            currency: { id: underAgeSupplementFee.currencyId },
          }
        : undefined,
    });
    console.log(accommodationEntity);
    return await this.accommodationRepo.save(accommodationEntity);
  }

  async updateAccommodation(
    id: string,
    updateAccommodationDto: UpdateAccommodationDto,
  ) {
    const { fees: updatedAccommodationFeesDto } = updateAccommodationDto;
    const accommodationRecord = await this.accommodationRepo.findOne({
      where: { id: id },
      relations: { fees: true },
    });

    if (!accommodationRecord) {
      throw new HttpException('accommodation not found', HttpStatus.NOT_FOUND);
    }
    // console.log(accommodationRecord.fees);

    const updatedAccommodationMeta = this._prepareAccommodationEntityData(
      updateAccommodationDto,
      accommodationRecord,
    );

    const accommodationFeesAsDto: UpdateAccommodationFeeDto[] =
      accommodationRecord.fees.map((fee) => ({
        ...fee,
        currencyId: fee.currency?.id,
      }));

    const feeDtoArray = this.intervalFeeManger.prepareIntervalFees(
      updatedAccommodationFeesDto,
      accommodationFeesAsDto,
    );

    // console.log(accommodationRecord.fees);

    // console.log(feeDtoArray);

    for (const dto of feeDtoArray) {
      if (dto.deletedDate) {
        continue;
      }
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

    const newFeesArray = feeDtoArray.map((dto) =>
      this.accommodationFeeRepo.create({
        ...dto,
        currency: { id: dto.currency?.id },
      }),
    );
    console.log(newFeesArray);

    updatedAccommodationMeta.fees = newFeesArray;

    return this.accommodationRepo.save(updatedAccommodationMeta);
  }

  createAccommodationFees(fees: CreateAccommodationFeeDto[]) {
    const accommodationFees: AccommodationFeeEntity[] = [];
    fees.forEach((fee) => {
      const accommodationFeeEntity = this.accommodationFeeRepo.create({
        ...fee,
        currency: { id: fee.currencyId },

        // feeType: { id: fee.feeType },
      });
      accommodationFees.push(accommodationFeeEntity);
    });
    return accommodationFees;
  }

  async visibilityToggle(accommodationId: string) {
    const accommodation = await this.accommodationRepo.findOne({
      where: { id: accommodationId },
    });
    if (!accommodation)
      throw new HttpException('Accommodation not found', HttpStatus.NOT_FOUND);

    accommodation.visibility = !accommodation.visibility;
    return this.accommodationRepo.save(accommodation);
  }

  async deleteAccommodation(accommodationId: string) {
    const isAccommodationExist = await this.accommodationRepo.exists({
      where: { id: accommodationId },
    });

    if (!isAccommodationExist) {
      throw new HttpException('Accommodation not found', HttpStatus.NOT_FOUND);
    }

    return await this.accommodationRepo.softDelete({ id: accommodationId });
  }

  private _prepareAccommodationEntityData(
    dto: UpdateAccommodationDto,
    existingAccommodation?: AccommodationEntity,
  ) {
    const {
      roomTypeId,
      bathroomTypeId,
      instituteBranchId,
      accommodationTypeId,
      dietTypeId,
      depositFee,
      underAgeSupplementFee,
      ...rest
    } = dto;

    console.log(accommodationTypeId);

    const accommodationEntity: AccommodationEntity =
      this.accommodationRepo.create({
        id: existingAccommodation
          ? existingAccommodation.id
          : existingAccommodation,
        ...rest,
        bathroomType: bathroomTypeId
          ? { id: bathroomTypeId }
          : existingAccommodation?.bathroomType,
        roomType: roomTypeId
          ? { id: roomTypeId }
          : existingAccommodation?.roomType,
        instituteBranch: instituteBranchId
          ? { id: instituteBranchId }
          : existingAccommodation?.instituteBranch,
        accommodationType: accommodationTypeId
          ? { id: accommodationTypeId }
          : existingAccommodation?.accommodationType,
        dietType: dietTypeId
          ? { id: dietTypeId }
          : existingAccommodation?.dietType,
        depositFee: depositFee
          ? {
              amount: depositFee.amount,
              currency: { id: depositFee.currencyId },
            }
          : existingAccommodation?.depositFee,
        underAgeSupplementFee: underAgeSupplementFee
          ? {
              amount: underAgeSupplementFee.amount,
              currency: { id: underAgeSupplementFee.currencyId },
            }
          : existingAccommodation?.underAgeSupplementFee,
      });
    return accommodationEntity;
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

  handleCreatingFees(newFees: UpdateAccommodationFeeDto[]) {
    const newFeesEntities: AccommodationFeeEntity[] = [];
    for (const fee of newFees) {
      const dtoInstance = plainToInstance(CreateAccommodationFeeDto, fee);
      const errors = validateSync(dtoInstance);
      if (errors.length > 0) {
        const messages = errors
          .map((error) => Object.values(error.constraints || {}))
          .flat();

        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }

      newFeesEntities.push(
        this.accommodationFeeRepo.create({
          ...fee,
          currency: { id: fee.currencyId },
        }),
      );
    }
    return newFeesEntities;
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

  handleTheAccommodationFees(
    fees: UpdateAccommodationFeeDto[],
    accommodationEntity: AccommodationEntity,
  ) {
    if (!areIntervalWeekValid(fees)) {
      throw new HttpException(
        'Accommodation fee intervals overlap or are invalid',
        HttpStatus.BAD_REQUEST,
      );
    }

    const { newFees, existingFeesToBeUpdated } =
      this.splitFeesToExistAndNotExist(fees);

    const createdBranches = this.handleCreatingFees(newFees);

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

    return [...createdBranches, ...updatedRecordsCopy, ...notTouchedFeesCopy];
  }
}
