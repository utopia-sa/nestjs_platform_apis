import { Injectable } from '@nestjs/common';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { AirportTransferFeeEntity } from './air-port-fee.entity';
import { Repository } from 'typeorm';
import { AirportTransferFeeTypeEntity } from './air-port-transfer-fee-type.entity';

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

  async getTypes() {
    return await this.airportTransferFeeTypeRepo.find({
      order: { sortNumber: 'ASC' },
    });
  }
}
