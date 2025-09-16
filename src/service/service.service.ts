import { Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { ServiceEntity } from './service.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';

@Injectable()
export class ServiceService {
  constructor(
    @InjectRepository(ServiceEntity)
    private categoryRepository: Repository<ServiceEntity>,
  ) {}
  async createService(serviceDto: CreateServiceDto, user: JwtPayload) {
    const service = this.categoryRepository.create({
      ...serviceDto,
      owner: { id: user.id },
    });
    console.log('service entity', service);
    return await this.categoryRepository.save(service);
  }
}
