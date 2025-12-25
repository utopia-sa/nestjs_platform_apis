import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OneTimeFeeTypeEntity } from './entity/one-time-fee-type.entity';
import { In, Repository } from 'typeorm';
import { CreateOneTimeFeeTypeDto } from './dto/create-one-time-fee-type.dto';
import { UpdateOneTimeTypeDto } from './dto/update-one-time-fee-type.dto';
import { OneTimeFeeEntity } from './entity/one-time-fee.entity';
import { CreateOneTimeFeeDto } from './dto/create-one-time-fee.dto';
import { UpdateOneTimeFeeDto } from './dto/update-one-time-fee.dto';

@Injectable()
export class OneTimeFeeService {
  constructor(
    @InjectRepository(OneTimeFeeTypeEntity)
    private oneTimeTypeRepo: Repository<OneTimeFeeTypeEntity>,
    @InjectRepository(OneTimeFeeEntity)
    private oneTimeFeeRepo: Repository<OneTimeFeeEntity>,
  ) { }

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

  async updateOneTimeFee(id: string, updateOneTimeFeeDto: UpdateOneTimeFeeDto) {
    // const feeTypeExist = await this.oneTimeTypeRepo.findOne({ where: { id: updateOneTimeFeeDto.typeId } });
    // if (!feeTypeExist) {
    //     throw new HttpException('fee type doesn\'t exist', HttpStatus.NOT_FOUND);
    // }

    const fee = await this.oneTimeFeeRepo.findOne({
      where: { id: updateOneTimeFeeDto.typeId },
    });
    if (!fee) throw new HttpException('fee not found', HttpStatus.NOT_FOUND);

    Object.assign(fee, updateOneTimeFeeDto);
    return await this.oneTimeFeeRepo.save(fee);
  }

  async removeOneTimeFee(id: string) {
    const fee = await this.oneTimeFeeRepo.findOne({ where: { id: id } });
    if (!fee) throw new HttpException('fee not found', HttpStatus.NOT_FOUND);
    return await this.oneTimeFeeRepo.softDelete(fee.id);
  }
}
