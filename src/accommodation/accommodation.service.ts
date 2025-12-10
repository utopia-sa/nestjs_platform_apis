import { Injectable } from '@nestjs/common';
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

    @InjectRepository(AccommodationEntity)
    private AccommodationRepo: Repository<AccommodationEntity>,
  ) {}

  // Diet Func
  async getDietTypes() {
    return await this.accommodationDietTypeRepo.find();
  }

  async createDietType(createDietTypeDto: CreateDietTypeDto) {
    return await this.accommodationDietTypeRepo.save(createDietTypeDto);
  }
  // End Diet Func

  // Bathroom Func
  async getBathroomTypes() {
    return await this.accommodationBathroomTypeRepo.find();
  }

  async createBathroomType(createBathroomType: CreateBathroomTypeDto) {
    return await this.accommodationBathroomTypeRepo.save(createBathroomType);
  }
  // End Bathroom Func

  // ROOM Func
  async getRoomType() {
    return await this.accommodationRoomTypeRepo.find();
  }

  async createRoomType(createRoomTypeDto: CreateRoomTypeDto) {
    return await this.accommodationRoomTypeRepo.save(createRoomTypeDto);
  }

  // END ROOM Func

  // accommodation Type FUN
  async getAccommodationType() {
    return await this.accommodationTypeRepo.find();
  }
  async createAccommodationType(accommodationTypeDto: AccommodationTypeDto) {
    return this.accommodationTypeRepo.save(accommodationTypeDto);
  }

  // END accommodation Type FUN

  async getAccommodation(instituteBranchId: string) {
    return await this.AccommodationRepo.find({
      where: { instituteBranch: { id: instituteBranchId } },
    });
  }

  async createAccommodation(createAccommodationDto: CreateAccommodationDto) {
    return await this.AccommodationRepo.save(createAccommodationDto);
  }
}
