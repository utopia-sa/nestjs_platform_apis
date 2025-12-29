import { Get, Injectable, Param } from '@nestjs/common';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { AirportTransferFeeEntity } from './air-port-fee.entity';
import { Repository } from 'typeorm';
import { AirportTransferFeeTypeEntity } from './air-port-transfer-fee-type.entity';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { ApiOperation, ApiParam } from '@nestjs/swagger';

@Injectable()
export class AirportTransferFeeService {
  constructor(
    @InjectRepository(AirportTransferFeeEntity)
    private airportTransferFeeRepo: Repository<AirportTransferFeeEntity>,

    @InjectRepository(AirportTransferFeeTypeEntity)
    private airportTransferFeeTypeRepo: Repository<AirportTransferFeeTypeEntity>,
  ) {}
  async createAirportFee(createDto: CreateAirportTransferFeeDto) {
    const { typeId, currencyId, airportId, amount, instituteBranchId } =
      createDto;

    const airportTransferFeeEntity = this.airportTransferFeeRepo.create({
      amount: amount,
      currency: { id: currencyId },
      airport: { id: airportId },
      type: { id: typeId },
      instituteBranch: { id: instituteBranchId },
    });

    return await this.airportTransferFeeRepo.save(airportTransferFeeEntity);
  }

  async getFeesOfInstitute(
    instituteBranchId: string,
    limit: number,
    offset: number,
  ) {
    const [items, total] = await this.airportTransferFeeRepo.findAndCount({
      where: { instituteBranch: { id: instituteBranchId } },
      relations: {
        instituteBranch: true,
        type: true,
      },
      take: limit,
      skip: (offset - 1) * limit,
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async getFeeById(id: string) {
    return await this.airportTransferFeeRepo.findOne({ where: { id: id } });
  }

  async getTypes() {
    return await this.airportTransferFeeTypeRepo.find({
      order: { sortNumber: 'ASC' },
    });
  }
}
