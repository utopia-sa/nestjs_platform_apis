import { Injectable } from '@nestjs/common';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { AirportTransferFeeEntity } from './air-port-fee.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AirportTransferFeeService {
  constructor(
    @InjectRepository(AirportTransferFeeEntity)
    private airportTransferFeeRepo: Repository<AirportTransferFeeEntity>,
  ) {}
  async createAirportFee(createDto: CreateAirportTransferFeeDto) {
    const { typeId, currencyId, airportId, amount } = createDto;

    const airportTransferFeeEntity = this.airportTransferFeeRepo.create({
      amount: amount,
      currency: { id: currencyId },
      airport: { id: airportId },
      type: { id: typeId },
    });

    return await this.airportTransferFeeRepo.save(airportTransferFeeEntity);
  }
}
