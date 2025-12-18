import { Injectable } from '@nestjs/common';
import { CreateOneTimeFeeDto } from './dto/one-time-fee/create-one-time-fee.dto';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { OneTimeFeeEntity } from './entities/one-time-fee/one-time-fee.entity';
import { SupplementFeeEntity } from './entities/supplement/supplement-fee.entity';
import { CreateSupplementFeeDto } from './dto/supplement/create-supplement-fee.dto';
import { OneTimeFeeTypeEntity } from './entities/one-time-fee/one-time-fee-types.entity';
import { CreateOneTimeFeeTypeDto } from './dto/one-time-fee/create-one-time-fee-type.dto';

@Injectable()
export class InstituteBranchFeeService {
  constructor(
    @InjectRepository(OneTimeFeeTypeEntity)
    private oneTimeFeeTypeRepo: Repository<OneTimeFeeTypeEntity>,

    @InjectRepository(OneTimeFeeEntity)
    private oneTimeFeeRepo: Repository<OneTimeFeeEntity>,

    @InjectRepository(SupplementFeeEntity)
    private supplementFeeRepo: Repository<SupplementFeeEntity>,
  ) {}

  async createOneTimeFeeType(createOneTimeFeeTypeDto: CreateOneTimeFeeTypeDto) {
    console.log(createOneTimeFeeTypeDto);
    const oneTimeFeeTypeEntity = this.oneTimeFeeTypeRepo.create({
      ...createOneTimeFeeTypeDto,
    });
    return await this.oneTimeFeeTypeRepo.save(oneTimeFeeTypeEntity);
  }

  async getOneTimeFeeTypes() {
    return await this.oneTimeFeeTypeRepo.find();
  }

  async createOneTimeFee(
    branchId: string,
    createOneTimeFeeDtoArray: CreateOneTimeFeeDto[],
  ) {
    const branchOneTimeFees: OneTimeFeeEntity[] = [];

    for (const oneTimeFee of createOneTimeFeeDtoArray) {
      const oneTimeFeeEntity = this.oneTimeFeeRepo.create({
        ...oneTimeFee,
        instituteBranch: { id: branchId },
        type: { id: oneTimeFee.typeId },
        currency: { id: oneTimeFee.currencyId },
      });
      branchOneTimeFees.push(oneTimeFeeEntity);
    }

    return await this.oneTimeFeeRepo.save(branchOneTimeFees);
  }

  async createSupplementFee(
    branchId: string,
    createSupplementFeeDtoArray: CreateSupplementFeeDto[],
  ) {
    const supplementFeeEntity: SupplementFeeEntity[] = [];

    for (const supplementFee of createSupplementFeeDtoArray) {
      const oneTimeFeeEntity = this.supplementFeeRepo.create({
        ...supplementFee,
        instituteBranch: { id: branchId },
        type: { id: supplementFee.typeId },
        currency: { id: supplementFee.currencyId },
      });
      supplementFeeEntity.push(oneTimeFeeEntity);
    }

    return await this.supplementFeeRepo.save(supplementFeeEntity);
  }

  // async createSupplementFee(
  //   branchId: string,
  //   createSupplementFeeDtoArray: CreateSupplementFeeDto[],
  // ) {
  //   const supplementFeeEntity: SupplementFeeEntity[] = [];

  //   for (const supplementFee of createSupplementFeeDtoArray) {
  //     const oneTimeFeeEntity = this.supplementFeeRepo.create({
  //       ...supplementFee,
  //       instituteBranch: { id: branchId },
  //       type: { id: supplementFee.typeId },
  //       currency: { id: supplementFee.currencyId },
  //     });
  //     supplementFeeEntity.push(oneTimeFeeEntity);
  //   }

  //   return await this.supplementFeeRepo.save(supplementFeeEntity);
  // }
}
