import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DurationEntity } from './durations.entity';
import { Repository } from 'typeorm';
import { CreateDurationDto } from './dto/create-duration.dto';

@Injectable()
export class DurationService {
  constructor(
    @InjectRepository(DurationEntity)
    private durationsRepo: Repository<DurationEntity>,
  ) {}

  async findAll() {
    return this.durationsRepo.find();
  }

  async create(dto: CreateDurationDto) {
    const duration = this.durationsRepo.create(dto);
    return this.durationsRepo.save(duration);
  }

  // Add findOne, update, remove, etc. if needed
}
