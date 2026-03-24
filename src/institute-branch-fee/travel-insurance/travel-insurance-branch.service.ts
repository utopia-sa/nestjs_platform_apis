// ... existing imports ...
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TravelInsuranceEntity } from './travel-insurance.entity';
import { CreateTravelInsuranceDto } from './dto/create-travel-insurance.dto';

import { TravelInsuranceFeeEntity } from './travel-insurance-fee.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { UpdateTravelInsuranceDto } from './dto/update-travel-insurance.dto';
import { CreateTravelInsuranceFeeDto } from './dto/create-travel-insurance-fee.dto';
import { IntervalFeeMangerService } from '../../interval-fee-manger/interval-fee-manger.service';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateTravelInsuranceFeeDto } from './dto/update-travel-insurance-fee.dto';

@Injectable()
export class TravelInsuranceService {
  constructor(
    @InjectRepository(TravelInsuranceEntity)
    private readonly travelInsuranceRepo: Repository<TravelInsuranceEntity>,

    @InjectRepository(TravelInsuranceFeeEntity)
    private readonly travelInsuranceFeeRepo: Repository<TravelInsuranceFeeEntity>,

    private intervalFeeManger: IntervalFeeMangerService,
  ) {}

  async createTravelInsurance(
    dto: CreateTravelInsuranceDto,
  ): Promise<TravelInsuranceEntity> {
    // const instituteBranch = await this.instituteBranchRepo.findOneByOrFail({
    //   id: dto.instituteBranchId,
    // });
    const { instituteBranchId, fees } = dto;

    const travelInsuranceOfBranch = await this.travelInsuranceRepo.findOne({
      where: { instituteBranch: { id: instituteBranchId } },
    });

    if (travelInsuranceOfBranch) {
      throw new HttpException(
        `Travel Insurance Already Exist Modify it instead`,
        HttpStatus.BAD_REQUEST,
      );
    }

    // Prepare the fees
    const feesEntityArray: TravelInsuranceFeeEntity[] = this.prepareFees(fees);

    const travelInsurance = this.travelInsuranceRepo.create({
      ...dto,
      instituteBranch: { id: instituteBranchId },
      fees: feesEntityArray,
    });

    return await this.travelInsuranceRepo.save(travelInsurance);
  }

  prepareFees(fees: CreateTravelInsuranceFeeDto[]) {
    const feesEntityArray: TravelInsuranceFeeEntity[] = [];
    for (const feeDto of fees) {
      const fee = this.travelInsuranceFeeRepo.create({
        ...feeDto,
        currency: { id: feeDto.currencyId },
      });
      feesEntityArray.push(fee);
    }
    return feesEntityArray;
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
    const insuranceFee = await this.travelInsuranceRepo.findOne({
      where: { id: id },
    });
    if (!insuranceFee)
      throw new HttpException('insurance fee not found', HttpStatus.NOT_FOUND);

    insuranceFee.visibility = !insuranceFee.visibility;
    return this.travelInsuranceRepo.save(insuranceFee);
  }

  async updateTravelInsurance(id: string, updateDto: UpdateTravelInsuranceDto) {
    const travelInsurance = await this.travelInsuranceRepo.findOne({
      where: { id: id },
      relations: { fees: true },
    });

    if (!travelInsurance) {
      throw new HttpException(
        'travel insurance not found',
        HttpStatus.NOT_FOUND,
      );
    }

    const { fees } = updateDto;

    const travelInsuranceFeesAsDto = travelInsurance.fees.map((fee) => ({
      ...fee,
      currencyId: fee.currency?.id,
    }));

    const feeDtoArray = this.intervalFeeManger.prepareIntervalFees(
      fees,
      travelInsuranceFeesAsDto,
    );

    for (const dto of feeDtoArray) {
      const errors = validateSync(
        plainToInstance(UpdateTravelInsuranceFeeDto, dto),
      );
      if (errors.length > 0) {
        const messages = errors.flatMap((e) =>
          Object.values(e.constraints ?? {}),
        );
        throw new HttpException(messages, HttpStatus.BAD_REQUEST);
      }
    }

    const newFeesArray = feeDtoArray.map((dto) =>
      this.travelInsuranceFeeRepo.create({
        ...dto,
        currency: { id: dto.currency?.id },
      }),
    );

    const updatedTravelInsurance = this.travelInsuranceRepo.create({
      id: travelInsurance.id,
      ...updateDto,
      fees: newFeesArray,
    });

    return await this.travelInsuranceRepo.save(updatedTravelInsurance);
  }
}
