import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AccommodationBathroomTypeEntity } from './sub-entities/accommodation-bathroom-type.entity';
import { Repository } from 'typeorm';
import { AccommodationRoomTypeEntity } from './sub-entities/accommodation-room-type.entity';
import { AccommodationTypeEntity } from './sub-entities/accommodation-type.entity';

@Injectable()
export class AccommodationService {
  constructor(
    @InjectRepository(AccommodationBathroomTypeEntity)
    private accommodationBathroomTypeRepo: Repository<AccommodationBathroomTypeEntity>,

    @InjectRepository(AccommodationRoomTypeEntity)
    private accommodationRoomTypeRepo: Repository<AccommodationRoomTypeEntity>,

    @InjectRepository(AccommodationTypeEntity)
    private accommodationTypeRepo: Repository<AccommodationTypeEntity>,
  ) {}

  async getBathroomTypes() {
    return await this.accommodationBathroomTypeRepo.find();
  }

  async getRoomType() {
    return await this.accommodationRoomTypeRepo.find();
  }

  async getAccommodationType() {
    return this.accommodationTypeRepo.find();
  }
}
