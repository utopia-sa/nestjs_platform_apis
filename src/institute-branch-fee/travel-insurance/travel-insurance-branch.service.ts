// ... existing imports ...
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TravelInsuranceEntity } from './travel-insurance.entity';
import { CreateTravelInsuranceDto } from './dto/create-travel-insurance.dto';

import { TravelInsuranceFeeEntity } from './travel-insurance-fee.entity';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { UpdateTravelInsuranceDto } from './dto/update-travel-insurance.dto';


@Injectable()
export class TravelInsuranceService {
  constructor(
    @InjectRepository(TravelInsuranceEntity)
    private readonly travelInsuranceRepo: Repository<TravelInsuranceEntity>,

    @InjectRepository(TravelInsuranceFeeEntity)
    private readonly travelInsuranceFeeRepo: Repository<TravelInsuranceFeeEntity>,
  ) { }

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

  async findByInstituteBranch(
    instituteBranchId: string,
    limit: number,
    offset: number,
  ) {
    const [items, total] = await this.travelInsuranceRepo.findAndCount({
      where: { instituteBranch: { id: instituteBranchId } },
      relations: { fees: { currency: true } },
      take: limit,
      skip: (offset - 1) * limit,
      order: { createdDate: 'DESC' },
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async findById(id: string) {
    const insurance = await this.travelInsuranceRepo.findOne({
      where: { id },
      relations: { fees: { currency: true }, instituteBranch: true },
    });
    if (!insurance) {
      throw new HttpException(
        'Travel insurance not found',
        HttpStatus.NOT_FOUND,
      );
    }
    return insurance;
  }

  // async update(id: string, updateDto: UpdateTravelInsuranceDto) {
  //   const insurance = await this.travelInsuranceRepo.findOne({
  //     where: { id },
  //     relations: { fees: true },
  //   });
  //   if (!insurance) {
  //     throw new HttpException(
  //       'Travel insurance not found',
  //       HttpStatus.NOT_FOUND,
  //     );
  //   }

  //   const { instituteBranchId, fees, ...rest } = updateDto;
  //   Object.assign(insurance, rest);

  //   if (instituteBranchId) {
  //     insurance.instituteBranch = { id: instituteBranchId } as any;
  //   }

  //   if (fees) {
  //     // Remove old fees
  //     await this.travelInsuranceFeeRepo.remove(insurance.fees);

  //     // Create new fees
  //     const feesEntityArray: TravelInsuranceFeeEntity[] = [];
  //     for (const feeDto of fees) {
  //       const fee = this.travelInsuranceFeeRepo.create({
  //         ...feeDto,
  //         currency: { id: feeDto.currencyId },
  //         travelInsurance: insurance,
  //       });
  //       feesEntityArray.push(fee);
  //     }
  //     insurance.fees = feesEntityArray;
  //   }

  //   return await this.travelInsuranceRepo.save(insurance);
  // }

  async remove(id: string) {
    const insurance = await this.travelInsuranceRepo.findOne({
      where: { id },
    });
    if (!insurance) {
      throw new HttpException(
        'Travel insurance not found',
        HttpStatus.NOT_FOUND,
      );
    }
    return await this.travelInsuranceRepo.softDelete(insurance.id);
  }

  async visibilityToggle(id: string) {
    const insuranceFee = await this.travelInsuranceFeeRepo.findOne({
      where: { id: id },
    });
    if (!insuranceFee)
      throw new HttpException('insurance fee not found', HttpStatus.NOT_FOUND);

    insuranceFee.visibility = !insuranceFee.visibility;
    return this.travelInsuranceRepo.save(insuranceFee);
  }

}
