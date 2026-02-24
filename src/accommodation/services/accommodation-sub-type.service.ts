import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AccommodationDietTypeEntity } from '../sub-entities/accommodation-diet-type.entity';
import { AccommodationBathroomTypeEntity } from '../sub-entities/accommodation-bathroom-type.entity';
import { AccommodationRoomTypeEntity } from '../sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from '../sub-entities/accommodation-type.entity';
import { CreateDietTypeDto } from '../dto/sub-types/create-diet-type.dto';
import { CreateBathroomTypeDto } from '../dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from '../dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from '../dto/sub-types/create-accommodation-type.dto';

/**
 * Handles CRUD for accommodation sub-types:
 * Diet types, Bathroom types, Room types, Accommodation types.
 */
@Injectable()
export class AccommodationSubTypeService {
  constructor(
    @InjectRepository(AccommodationDietTypeEntity)
    private readonly dietTypeRepo: Repository<AccommodationDietTypeEntity>,

    @InjectRepository(AccommodationBathroomTypeEntity)
    private readonly bathroomTypeRepo: Repository<AccommodationBathroomTypeEntity>,

    @InjectRepository(AccommodationRoomTypeEntity)
    private readonly roomTypeRepo: Repository<AccommodationRoomTypeEntity>,

    @InjectRepository(AccommodationTypeEntity)
    private readonly accommodationTypeRepo: Repository<AccommodationTypeEntity>,
  ) {}

  // ── Diet Types ──────────────────────────────────────────────

  async getDietTypes(isDefault?: boolean) {
    return this.dietTypeRepo.find({
      where: { isDefault },
    });
  }

  async createDietType(dto: CreateDietTypeDto) {
    const exists = await this.dietTypeRepo.exists({
      where: { name: dto.name },
    });
    if (exists) {
      throw new HttpException(
        'Diet Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.dietTypeRepo.save(dto);
  }

  // ── Bathroom Types ──────────────────────────────────────────

  async getBathroomTypes(isDefault?: boolean) {
    return this.bathroomTypeRepo.find({
      where: { isDefault },
    });
  }

  async createBathroomType(dto: CreateBathroomTypeDto) {
    const exists = await this.bathroomTypeRepo.exists({
      where: { name: dto.name },
    });
    if (exists) {
      throw new HttpException(
        'Bathroom Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.bathroomTypeRepo.save(dto);
  }

  // ── Room Types ──────────────────────────────────────────────

  async getRoomType(isDefault?: boolean) {
    return this.roomTypeRepo.find({
      where: { isDefault },
    });
  }

  async createRoomType(dto: CreateRoomTypeDto) {
    const exists = await this.roomTypeRepo.exists({
      where: { name: dto.name },
    });
    if (exists) {
      throw new HttpException(
        'Room Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.roomTypeRepo.save(dto);
  }

  // ── Accommodation Types ─────────────────────────────────────

  async getAccommodationType(isDefault?: boolean) {
    return this.accommodationTypeRepo.find({
      where: { isDefault },
      order: { sortNumber: 'ASC' },
    });
  }

  async createAccommodationType(dto: AccommodationTypeDto) {
    const exists = await this.accommodationTypeRepo.exists({
      where: { name: dto.name },
    });
    if (exists) {
      throw new HttpException(
        'Accommodation Type Already Exist',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.accommodationTypeRepo.save(dto);
  }

  // ── Validation helpers (used by AccommodationService) ───────

  async validateRoomTypeExists(id: string): Promise<void> {
    const exists = await this.roomTypeRepo.exists({ where: { id } });
    if (!exists) {
      throw new HttpException('Room Type Not Exist', HttpStatus.NOT_FOUND);
    }
  }

  async validateBathroomTypeExists(id: string): Promise<void> {
    const exists = await this.bathroomTypeRepo.exists({ where: { id } });
    if (!exists) {
      throw new HttpException('Bathroom Type Not Exist', HttpStatus.NOT_FOUND);
    }
  }

  async validateAccommodationTypeExists(id: string): Promise<void> {
    const exists = await this.accommodationTypeRepo.exists({ where: { id } });
    if (!exists) {
      throw new HttpException(
        'Accommodation Type Not Exist',
        HttpStatus.NOT_FOUND,
      );
    }
  }
}
