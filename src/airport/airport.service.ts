import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { AirportEntity } from './airport.entity';
import { ILike, Repository } from 'typeorm';
import { CityEntity } from 'src/location/city.entity';
import { CreateAirportDto } from './dto/create-air-port.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { UpdateAirportDto } from './dto/update-airport.dto';

@Injectable()
export class AirportService {
  constructor(
    @InjectRepository(AirportEntity)
    private readonly airportRepo: Repository<AirportEntity>,
    @InjectRepository(CityEntity)
    private readonly cityRepo: Repository<CityEntity>,
  ) {}
  async create(dto: CreateAirportDto): Promise<AirportEntity> {
    // Find the referenced city
    const { cityId } = dto;
    const city = await this.cityRepo.findOne({ where: { id: cityId } });
    if (!city) throw new NotFoundException('City not found');

    const airport = this.airportRepo.create({
      name: dto.name,
      nameAr: dto.nameAr,
      visibility: dto.visibility ?? true,
      city: { id: cityId },
    });
    return this.airportRepo.save(airport);
  }

  async findAll(
    limit: number,
    offset: number,
    searchString?: string,
    visibility?: boolean,
  ) {
    const where = searchString
      ? [
          {
            name: ILike(`%${searchString.toLowerCase().trim()}%`),
            visibility: visibility,
          },
          { nameAr: ILike(`%${searchString.trim()}%`), visibility: visibility },
        ]
      : { visibility: visibility };

    const [items, total] = await this.airportRepo.findAndCount({
      take: limit,
      skip: (offset - 1) * limit,
      order: { name: 'ASC', nameAr: 'ASC' },
      where,
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async update(id: string, dto: UpdateAirportDto): Promise<AirportEntity> {
    const airport = await this.airportRepo.findOne({ where: { id } });
    if (!airport) throw new NotFoundException('Airport not found');

    if (dto.cityId) {
      const city = await this.cityRepo.findOne({ where: { id: dto.cityId } });
      if (!city) throw new NotFoundException('City not found');
      airport.city = city;
    }
    if (dto.name !== undefined) airport.name = dto.name;
    if (dto.nameAr !== undefined) airport.nameAr = dto.nameAr;
    if (dto.visibility !== undefined) airport.visibility = dto.visibility;

    return this.airportRepo.save(airport);
  }

  async getAirportById(id: string) {
    const airPortExist = await this.airportRepo.findOne({
      where: { id: id },
      relations: {
        city: true,
      },
    });
    if (!airPortExist)
      throw new HttpException("air port doesn't exist", HttpStatus.NOT_FOUND);

    return await this.airportRepo.save(airPortExist);
  }

  async removeAirportById(id: string) {
    const airPortExist = await this.airportRepo.findOne({ where: { id: id } });
    if (!airPortExist)
      throw new HttpException("air port doesn't exist", HttpStatus.NOT_FOUND);
    return await this.airportRepo.softDelete(id);
    // return 'airport deleted successfully';
  }

  async visibilityToggle(id: string) {
    const airport = await this.airportRepo.findOne({
      where: { id: id },
    });
    if (!airport)
      throw new HttpException('airport not found', HttpStatus.NOT_FOUND);

    airport.visibility = !airport.visibility;
    return await this.airportRepo.save(airport);
    // return 'visiblity changed successfully'
  }
}
