import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AccommodationEntity } from './accommodation.entity';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { UpdateAccommodationDto } from './dto/update-accommodation.dto';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';
import { AccommodationSubTypeService } from './services/accommodation-sub-type.service';
import { AccommodationFeeService } from './services/accommodation-fee.service';

/**
 * Core accommodation CRUD operations.
 * Delegates sub-type validation to AccommodationSubTypeService
 * and fee management to AccommodationFeeService.
 */
@Injectable()
export class AccommodationService {
  constructor(
    @InjectRepository(AccommodationEntity)
    private readonly accommodationRepo: Repository<AccommodationEntity>,

    private readonly subTypeService: AccommodationSubTypeService,
    private readonly feeService: AccommodationFeeService,
  ) {}

  async getAccommodationOfInstitute(
    instituteBranchId: string,
    limit: number,
    offset: number,
    visibility?: boolean,
  ) {
    const [items, total] = await this.accommodationRepo.findAndCount({
      where: {
        instituteBranch: { id: instituteBranchId },
        visibility,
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
    if (!accommodationId) {
      throw new HttpException(
        'accommodation Id Not Found',
        HttpStatus.NOT_FOUND,
      );
    }

    return this.accommodationRepo.findOne({
      where: { id: accommodationId },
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
    });
  }

  async createAccommodation(dto: CreateAccommodationDto) {
    const {
      roomTypeId,
      bathroomTypeId,
      instituteBranchId,
      accommodationTypeId,
      dietTypeId,
      fees,
      depositFee,
      underAgeSupplementFee,
    } = dto;

    // Validate sub-types exist (SRP — delegated)
    await this.subTypeService.validateRoomTypeExists(roomTypeId);
    await this.subTypeService.validateBathroomTypeExists(bathroomTypeId);
    await this.subTypeService.validateAccommodationTypeExists(
      accommodationTypeId,
    );

    const feeEntities = fees ? this.feeService.createFeeEntities(fees) : [];

    const entity = this.accommodationRepo.create({
      ...dto,
      bathroomType: { id: bathroomTypeId },
      roomType: { id: roomTypeId },
      instituteBranch: { id: instituteBranchId },
      accommodationType: { id: accommodationTypeId },
      dietType: { id: dietTypeId },
      fees: feeEntities,
      depositFee: depositFee
        ? { amount: depositFee.amount, currency: { id: depositFee.currencyId } }
        : undefined,
      underAgeSupplementFee: underAgeSupplementFee
        ? {
            amount: underAgeSupplementFee.amount,
            currency: { id: underAgeSupplementFee.currencyId },
          }
        : undefined,
    });

    return this.accommodationRepo.save(entity);
  }

  async updateAccommodation(id: string, dto: UpdateAccommodationDto) {
    const existing = await this.accommodationRepo.findOne({
      where: { id },
      relations: { fees: true },
    });

    if (!existing) {
      throw new HttpException('accommodation not found', HttpStatus.NOT_FOUND);
    }

    const updatedEntity = this._prepareEntityData(dto, existing);

    // Delegate fee preparation
    const newFeesArray = this.feeService.prepareUpdatedFees(
      dto.fees,
      existing.fees,
    );
    updatedEntity.fees = newFeesArray;

    return this.accommodationRepo.save(updatedEntity);
  }

  async visibilityToggle(accommodationId: string) {
    const accommodation = await this.accommodationRepo.findOne({
      where: { id: accommodationId },
    });

    if (!accommodation) {
      throw new HttpException('Accommodation not found', HttpStatus.NOT_FOUND);
    }

    accommodation.visibility = !accommodation.visibility;
    return this.accommodationRepo.save(accommodation);
  }

  async deleteAccommodation(accommodationId: string) {
    const exists = await this.accommodationRepo.exists({
      where: { id: accommodationId },
    });

    if (!exists) {
      throw new HttpException('Accommodation not found', HttpStatus.NOT_FOUND);
    }

    return this.accommodationRepo.softDelete({ id: accommodationId });
  }

  // ── Private helpers ─────────────────────────────────────────

  private _prepareEntityData(
    dto: UpdateAccommodationDto,
    existing?: AccommodationEntity,
  ): AccommodationEntity {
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

    return this.accommodationRepo.create({
      id: existing?.id,
      ...rest,
      bathroomType: bathroomTypeId
        ? { id: bathroomTypeId }
        : existing?.bathroomType,
      roomType: roomTypeId ? { id: roomTypeId } : existing?.roomType,
      instituteBranch: instituteBranchId
        ? { id: instituteBranchId }
        : existing?.instituteBranch,
      accommodationType: accommodationTypeId
        ? { id: accommodationTypeId }
        : existing?.accommodationType,
      dietType: dietTypeId ? { id: dietTypeId } : existing?.dietType,
      depositFee: depositFee
        ? { amount: depositFee.amount, currency: { id: depositFee.currencyId } }
        : existing?.depositFee,
      underAgeSupplementFee: underAgeSupplementFee
        ? {
            amount: underAgeSupplementFee.amount,
            currency: { id: underAgeSupplementFee.currencyId },
          }
        : existing?.underAgeSupplementFee,
    });
  }
}
