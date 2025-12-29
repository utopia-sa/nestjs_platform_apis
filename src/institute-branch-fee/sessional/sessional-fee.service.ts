import { UpdateSessionalFeeDto } from './dto/update-sessional-fee.dto';
import { CreateSessionalFeeDto } from './dto/create-sessional-fee.dto';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SessionalTypeEntity } from './entity/sessional-type.entity';
import { In, Repository } from 'typeorm';
import { SessionalFeeEntity } from './entity/sessional-fee.entity';
import { CreateSessionalFeeTypeDto } from './dto/create-sessional-fee-type.dto';
import { UpdateSessionalFeeTypeDto } from './dto/update-sessional-fee-type.dto';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';

@Injectable()
export class SessionalFeeService {
  constructor(
    @InjectRepository(SessionalTypeEntity)
    private sessionalTypeRepo: Repository<SessionalTypeEntity>,
    @InjectRepository(SessionalFeeEntity)
    private sessionalFeeRepo: Repository<SessionalFeeEntity>,
  ) {}

  ////// sessional fee type methods //////

  async createSessionalFeeType(createSessionlType: CreateSessionalFeeTypeDto) {
    const typeExist = await this.sessionalTypeRepo.findOne({
      where: { name: createSessionlType.name },
    });
    if (typeExist)
      throw new HttpException('fee type already exist', HttpStatus.CONFLICT);
    const feeType = this.sessionalTypeRepo.create(createSessionlType);
    return await this.sessionalTypeRepo.save(feeType);
  }

  async getAllSessionalTypes() {
    return await this.sessionalTypeRepo.find();
  }

  async updateSessionalFeeType(
    id: string,
    updateSessionalType: UpdateSessionalFeeTypeDto,
  ) {
    const feeExist = await this.sessionalTypeRepo.findOne({
      where: { id: id },
    });
    if (!feeExist)
      throw new HttpException("fee type doesn't exist", HttpStatus.NOT_FOUND);

    Object.assign(feeExist, updateSessionalType);
    return await this.sessionalTypeRepo.save(feeExist);
  }

  async removeSessionalType(id: string) {
    const feeExist = await this.sessionalTypeRepo.findOne({
      where: { id: id },
    });
    if (!feeExist)
      throw new HttpException("fee type doesn't exist", HttpStatus.NOT_FOUND);
    return await this.sessionalTypeRepo.softDelete(feeExist.id);
  }

  ////// sessional fees methods //////

  async createSessionalFee(createSessionalFeeArray: CreateSessionalFeeDto[]) {
    const instituteBranches = new Set(
      createSessionalFeeArray.map((dto) => dto.branchId),
    );

    if (instituteBranches.size > 1) {
      throw new HttpException(
        'Multiple branch IDs found, only one is allowed.',
        HttpStatus.BAD_REQUEST,
      );
    }

    const typeIds = createSessionalFeeArray.map((dto) => dto.typeId);

    const typeExist = await this.sessionalTypeRepo.find({
      where: { id: In(typeIds) },
    });

    if (typeIds.length > typeExist.length) {
      throw new HttpException(
        `You Can't Duplicate the type`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const branchId = Array.from(instituteBranches)[0]; // this is the single allowed branchId

    const isThereAnySessionalWithTheSameType = await this.sessionalFeeRepo.find(
      {
        where: { instituteBranch: { id: branchId }, type: { id: In(typeIds) } },
      },
    );

    if (isThereAnySessionalWithTheSameType.length > 0) {
      throw new HttpException(
        `You Can't Recreate this type for the same institute`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const sessionalFeeEntityArray: SessionalFeeEntity[] = [];
    for (const sessionalFeeDto of createSessionalFeeArray) {
      const { currencyId, branchId, typeId } = sessionalFeeDto;

      const feeEntity = this.sessionalFeeRepo.create({
        ...sessionalFeeDto,

        currency: { id: currencyId },
        instituteBranch: { id: branchId },
        type: { id: typeId },
      });
      sessionalFeeEntityArray.push(feeEntity);
    }

    return await this.sessionalFeeRepo.save(sessionalFeeEntityArray);
  }

  async getAllFees() {
    return await this.sessionalFeeRepo.find();
  }

  async getFeeById(id: string) {
    return await this.sessionalFeeRepo.find({ where: { id: id } });
  }

  async getFeesOfInstitute(
    instituteBranchId: string,
    limit: number,
    offset: number,
  ) {
    // return await this.sessionalFeeRepo.find({
    //   where: { instituteBranch: { id: instituteBranchId } },
    // });

    const [items, total] = await this.sessionalFeeRepo.findAndCount({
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

  
  async updateSessionalFee(
    id: string,
    updateSessionalFeeDto: UpdateSessionalFeeDto,
  ) {
    const fee = await this.sessionalFeeRepo.findOne({
      where: { id: updateSessionalFeeDto.typeId },
    });
    if (!fee) throw new HttpException('fee not found', HttpStatus.NOT_FOUND);
    Object.assign(fee, updateSessionalFeeDto);
    return await this.sessionalFeeRepo.save(fee);
  }

  async removeSessionalFee(id: string) {
    const fee = await this.sessionalFeeRepo.findOne({ where: { id: id } });
    if (!fee) throw new HttpException('fee not found', HttpStatus.NOT_FOUND);
    return await this.sessionalFeeRepo.softDelete(fee.id);
  }
}
