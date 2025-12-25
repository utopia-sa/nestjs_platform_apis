// ... existing imports ...
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TravelInsuranceEntity } from './travel-insurance.entity';
import { CreateTravelInsuranceDto } from './dto/create-travel-insurance.dto';

import { TravelInsuranceFeeEntity } from './travel-insurance-fee.entity';

@Injectable()
export class TravelInsuranceService {
  constructor(
    @InjectRepository(TravelInsuranceEntity)
    private readonly travelInsuranceRepo: Repository<TravelInsuranceEntity>,

    @InjectRepository(TravelInsuranceFeeEntity)
    private readonly travelInsuranceFeeRepo: Repository<TravelInsuranceFeeEntity>,
  ) {}

  async createTravelInsurance(
    dto: CreateTravelInsuranceDto,
  ): Promise<TravelInsuranceEntity> {
    // const instituteBranch = await this.instituteBranchRepo.findOneByOrFail({
    //   id: dto.instituteBranchId,
    // });
    const { instituteBranchId, fees } = dto;

    // Prepare the fees
    const feesEntityArray: TravelInsuranceFeeEntity[] = [];
    for (const feeDto of fees) {
      const fee = this.travelInsuranceFeeRepo.create({
        ...feeDto,
        currency: { id: feeDto.currencyId },
      });
      feesEntityArray.push(fee);
    }

    const travelInsurance = this.travelInsuranceRepo.create({
      ...dto,
      instituteBranch: { id: instituteBranchId },
      fees: feesEntityArray,
    });

    return await this.travelInsuranceRepo.save(travelInsurance);
  }
}
