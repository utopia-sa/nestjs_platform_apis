import { Injectable } from '@nestjs/common';
import { CreateOneTimeFeeDto } from './dto/one-time-fee/create-one-time-fee.dto';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';
import { OneTimeFeeEntity } from './entities/one-time-fee/one-time-fee.entity';
import { SupplementFeeEntity } from './entities/supplement/supplement-fee.entity';
import { CreateSupplementFeeDto } from './dto/sessional-fee/create-supplement-fee.dto';
import { OneTimeFeeTypeEntity } from './entities/one-time-fee/one-time-fee-types.entity';
import { CreateOneTimeFeeTypeDto } from './dto/one-time-fee/create-one-time-fee-type.dto';
import { CreateSupplementFeeTypeDto } from './dto/sessional-fee/create-supplement-fee-type.dto';
import { SupplementFeeTypeEntity } from './entities/supplement/supplement-fee-types.entity';

@Injectable()
export class InstituteBranchFeeService {
  constructor(
    @InjectRepository(OneTimeFeeTypeEntity)
    private oneTimeFeeTypeRepo: Repository<OneTimeFeeTypeEntity>,

    @InjectRepository(OneTimeFeeEntity)
    private oneTimeFeeRepo: Repository<OneTimeFeeEntity>,

    @InjectRepository(SupplementFeeTypeEntity)
    private supplementFeeTypeRepo: Repository<SupplementFeeTypeEntity>,

    @InjectRepository(SupplementFeeEntity)
    private supplementFeeRepo: Repository<SupplementFeeEntity>,
  ) {}
  // One Time Fee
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
  // END One Time Fee

  // Supplement Fee

  async createSupplementFeeType(
    createSupplementFeeTypeDto: CreateSupplementFeeTypeDto,
  ) {
    // console.log(createOneTimeFeeTypeDto);
    const supplementFeeTypeEntity = this.supplementFeeTypeRepo.create({
      ...createSupplementFeeTypeDto,
    });
    return await this.supplementFeeTypeRepo.save(supplementFeeTypeEntity);
  }

  async getSupplementFeeTypes() {
    return await this.supplementFeeTypeRepo.find();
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
