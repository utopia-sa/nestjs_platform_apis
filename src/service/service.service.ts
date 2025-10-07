import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { ServiceEntity } from './service.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { createMessageResponse } from '../utils/response-message.util';
import { checkUpdateBody } from '../utils/check-partial-update.util';

@Injectable()
export class ServiceService {
  constructor(
    @InjectRepository(ServiceEntity)
    private serviceRepository: Repository<ServiceEntity>,
  ) {}

  async createService(serviceDto: CreateServiceDto, user: JwtPayload) {
    const service = this.serviceRepository.create({
      ...serviceDto,
      owner: { id: user.id },
      category: { id: serviceDto.categoryId },
    });
    return await this.serviceRepository.save(service);
  }

  async deleteService(id: string) {
    const service = await this.serviceRepository.findOne({ where: { id: id } });
    if (!service) {
      throw new HttpException('Service not found', HttpStatus.NOT_FOUND);
    }
    await this.serviceRepository.softDelete(service.id);
    return createMessageResponse('Service deleted successfully');
  }

  async updateService(id: string, serviceDto: UpdateServiceDto) {
    checkUpdateBody(serviceDto);
    const service = await this.serviceRepository.findOne({ where: { id: id } });
    if (!service) {
      throw new HttpException('Service not found', HttpStatus.NOT_FOUND);
    }
    Object.assign(service, serviceDto);
    if (serviceDto.categoryId) {
      service.category = { id: serviceDto.categoryId } as any;
    }
    return await this.serviceRepository.save(service);
  }

  getServices() {
    return this.serviceRepository.find({ relations: { category: true } });
  }

  getPublicServices() {
    return this.serviceRepository.find({
      select: {
        name: true,
        nameAr: true,
        description: true,
        descriptionAr: true,
      },
      where: { visibility: true },
    });
  }

  async getServiceById(id: string) {
    const service = await this.serviceRepository.findOne({
      where: { id: id },
      relations: { category: true },
    });
    if (!service) {
      throw new HttpException('Service not found', HttpStatus.NOT_FOUND);
    }
    return service;
  }
}
