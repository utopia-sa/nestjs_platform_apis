import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OneTimeFeeTypeEntity } from './entity/one-time-fee-type.entity';
import { In, Repository } from 'typeorm';
import { CreateOneTimeFeeTypeDto } from './dto/create-one-time-fee-type.dto';
import { UpdateOneTimeTypeDto } from './dto/update-one-time-fee-type.dto';
import { OneTimeFeeEntity } from './entity/one-time-fee.entity';
import { CreateOneTimeFeeDto } from './dto/create-one-time-fee.dto';
import { UpdateOneTimeFeeDto } from './dto/update-one-time-fee.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';

@Injectable()
export class OneTimeFeeService {
  constructor(
    @InjectRepository(OneTimeFeeTypeEntity)
    private oneTimeTypeRepo: Repository<OneTimeFeeTypeEntity>,
    @InjectRepository(OneTimeFeeEntity)
    private oneTimeFeeRepo: Repository<OneTimeFeeEntity>,
  ) {}

  ////// one time fee Types methods////////

  async createOneTimeType(createOneTimeType: CreateOneTimeFeeTypeDto) {
    // const oneTimeType = new OneTimeFeeTypeEntity;
    const feeExist = await this.oneTimeTypeRepo.findOne({
      where: { name: createOneTimeType.name },
    });
    if (feeExist) {
      throw new HttpException('fee type already exist', HttpStatus.CONFLICT);
    }
    const feeType = this.oneTimeTypeRepo.create(
      createOneTimeType,
      /*{
                name: createOneTimeType.name,
                nameAr: createOneTimeType.nameAr,
                description: createOneTimeType.description,
                descriptionAr: createOneTimeType.descriptionAr
            }*/
    );
    console.log(feeType);

    return await this.oneTimeTypeRepo.save(feeType);
  }

  async findAllFeeTypes() {
    return await this.oneTimeTypeRepo.find();
  }

  async updateOneTimeTypes(
    id: string,
    updateOneTimeType: UpdateOneTimeTypeDto,
  ) {
    const feeExist = await this.oneTimeTypeRepo.findOne({ where: { id: id } });
    if (!feeExist) {
      throw new HttpException("fee type doesn't exist", HttpStatus.NOT_FOUND);
    }
    Object.assign(feeExist, updateOneTimeType);
    return await this.oneTimeTypeRepo.save(feeExist);
  }

  async removeOneTimeType(id: string) {
    const feeExist = await this.oneTimeTypeRepo.findOne({ where: { id: id } });
    if (!feeExist) {
      throw new HttpException("fee type doesn't exist", HttpStatus.NOT_FOUND);
    }

    return await this.oneTimeTypeRepo.softDelete(feeExist.id);
  }

  ////// one time fee methods////////

  async createOneTimeFee(createOneTimeFeeArray: CreateOneTimeFeeDto[]) {
    const typeIds = createOneTimeFeeArray.map((dto) => dto.typeId);
    const feeTypesExist = await this.oneTimeTypeRepo.find({
      where: { id: In(typeIds) },
    });

    if (typeIds.length !== feeTypesExist.length) {
      throw new HttpException(
        "Some fee types don't exist",
        HttpStatus.NOT_FOUND,
      );
    }

    const oneTimeFeeEntityArray: OneTimeFeeEntity[] = [];
    for (const createOneTimeFeeDto of createOneTimeFeeArray) {
      const { currencyId, typeId, instituteBranchId } = createOneTimeFeeDto;
      const fee = this.oneTimeFeeRepo.create({
        ...createOneTimeFeeDto,
        currency: { id: currencyId },
        instituteBranch: { id: instituteBranchId },
        type: { id: typeId },
      });
      oneTimeFeeEntityArray.push(fee);
    }

    return await this.oneTimeFeeRepo.save(oneTimeFeeEntityArray);
  }

  async findAllFees() {
    return await this.oneTimeFeeRepo.find();
  }

  async findFee(id: string) {
    return await this.oneTimeFeeRepo.findOne({
      where: { id: id },
      relations: { type: true, currency: true },
    });
  }

  async findOneTimeFeesOfBranch(
    instituteBranchId: string,
    limit: number,
    offset: number,
  ) {
    const [items, total] = await this.oneTimeFeeRepo.findAndCount({
      where: { instituteBranch: { id: instituteBranchId } },
      relations: { type: true, currency: true },
      take: limit,
      skip: (offset - 1) * limit,
      order: { createdDate: 'DESC' },
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async updateOneTimeFee(id: string, updateOneTimeFeeDto: UpdateOneTimeFeeDto) {
    const fee = await this.oneTimeFeeRepo.findOne({
      where: { id: id },
    });
    if (!fee) {
      throw new HttpException('one time fee not found', HttpStatus.NOT_FOUND);
    }

    const { amount, visibility, typeId, currencyId, instituteBranchId } =
      updateOneTimeFeeDto;

    // Object.assign(fee, updateOneTimeFeeDto);
    const updatedFee = this.oneTimeFeeRepo.create({
      id: fee.id,
      amount: amount ? amount : fee.amount,
      visibility: visibility ? visibility : fee.visibility,
      type: typeId ? { id: typeId } : fee.type,
      currency: currencyId ? { id: currencyId } : fee.currency,
      instituteBranch: instituteBranchId
        ? { id: instituteBranchId }
        : fee.instituteBranch,
    });
    return await this.oneTimeFeeRepo.save(updatedFee);
  }

  async removeOneTimeFee(id: string) {
    const fee = await this.oneTimeFeeRepo.findOne({ where: { id: id } });
    if (!fee) throw new HttpException('fee not found', HttpStatus.NOT_FOUND);
    return await this.oneTimeFeeRepo.softDelete(fee.id);
  }

  async visibilityToggle(id: string) {
    const oneTimeFee = await this.oneTimeFeeRepo.findOne({
      where: { id: id },
    });
    if (!oneTimeFee)
      throw new HttpException('one-Time-Fee not found', HttpStatus.NOT_FOUND);

    oneTimeFee.visibility = !oneTimeFee.visibility;
    return this.oneTimeFeeRepo.save(oneTimeFee);
  }
}
