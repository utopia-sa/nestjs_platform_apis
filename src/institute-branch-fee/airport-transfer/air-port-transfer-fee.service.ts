import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { CreateAirportTransferFeeDto } from './dto/create-airport-fee.dto';
import { UpdateAirportTransferFeeDto } from './dto/update-airport-fee.dto';
import { CreateAirPortFeeTypeDto } from './dto/create-airport-fee-type.dto';
import { UpdateAirportFeeTypeDto } from './dto/update-airport-fee-type.dto';
import { AirportTransferFeeEntity } from './air-port-fee.entity';
import { AirportTransferFeeTypeEntity } from './air-port-transfer-fee-type.entity';
import { PaginationResponseDto } from 'src/utils/dto/pagination-resposne.dto';
import { AirportTransferFeeItemDto } from './dto/create-airport-transfer-fee-item.dto';

@Injectable()
export class AirportTransferFeeService {
  constructor(
    @InjectRepository(AirportTransferFeeEntity)
    private airportTransferFeeRepo: Repository<AirportTransferFeeEntity>,
    @InjectRepository(AirportTransferFeeTypeEntity)
    private airportTransferFeeTypeRepo: Repository<AirportTransferFeeTypeEntity>,
  ) {}

  ////// airport fee Types methods //////

  async createAirportFeeType(createDto: CreateAirPortFeeTypeDto) {
    const feeExist = await this.airportTransferFeeTypeRepo.findOne({
      where: { name: createDto.name },
    });
    if (feeExist) {
      throw new HttpException(
        'Airport fee type already exists',
        HttpStatus.CONFLICT,
      );
    }

    const feeType = this.airportTransferFeeTypeRepo.create(createDto);
    return await this.airportTransferFeeTypeRepo.save(feeType);
  }

  async findAllFeeTypes() {
    return await this.airportTransferFeeTypeRepo.find({
      order: { sortNumber: 'ASC' },
    });
  }

  async updateAirportFeeType(id: string, updateDto: UpdateAirportFeeTypeDto) {
    const feeExist = await this.airportTransferFeeTypeRepo.findOne({
      where: { id: id },
    });
    if (!feeExist) {
      throw new HttpException(
        "Airport fee type doesn't exist",
        HttpStatus.NOT_FOUND,
      );
    }

    Object.assign(feeExist, updateDto);
    return await this.airportTransferFeeTypeRepo.save(feeExist);
  }

  async removeAirportFeeType(id: string) {
    const feeExist = await this.airportTransferFeeTypeRepo.findOne({
      where: { id: id },
    });
    if (!feeExist) {
      throw new HttpException(
        "Airport fee type doesn't exist",
        HttpStatus.NOT_FOUND,
      );
    }

    return await this.airportTransferFeeTypeRepo.softDelete(feeExist.id);
  }

  ////// airport fee methods //////

  async createAirportFee(createAirportFee: CreateAirportTransferFeeDto) {
    const { instituteBranchId, fees } = createAirportFee;
    if (this.checkAirportTypeDtoDuplicates(fees)) {
      throw new HttpException(
        `We Can't accept duplicates`,
        HttpStatus.BAD_REQUEST,
      );
    }

    const typeIds = fees.map((dto) => dto.typeId);

    const feeTypesExist = await this.airportTransferFeeTypeRepo.find({
      where: { id: In(typeIds) },
    });

    if (typeIds.length !== feeTypesExist.length) {
      throw new HttpException(
        "Some airport fee types don't exist",
        HttpStatus.NOT_FOUND,
      );
    }

    const airportFeesForTheInstitute = await this.airportTransferFeeRepo.find({
      where: { id: createAirportFee.instituteBranchId },
      relations: { type: true, airport: true },
    });

    if (
      this.isExistingAirportTransferAndDtoDuplicates(
        airportFeesForTheInstitute,
        fees,
      )
    ) {
      throw new HttpException(
        `Can't insert duplicates`,
        HttpStatus.BAD_REQUEST,
      );
    }
    // checkIfTypes();

    const airportFeeEntityArray: AirportTransferFeeEntity[] = [];
    for (const createDto of fees) {
      const { currencyId, typeId, airportId } = createDto;
      const fee = this.airportTransferFeeRepo.create({
        ...createDto,
        currency: { id: currencyId },
        instituteBranch: { id: instituteBranchId },
        type: { id: typeId },
        airport: { id: airportId },
      });
      airportFeeEntityArray.push(fee);
    }

    return await this.airportTransferFeeRepo.save(airportFeeEntityArray);
  }

  isExistingAirportTransferAndDtoDuplicates(
    existingAirportFeesForTheInstitute: AirportTransferFeeEntity[],
    airportTransferDto: AirportTransferFeeItemDto[],
  ) {
    // Index the existing entities for fast lookup
    const existingKeys = new Set(
      existingAirportFeesForTheInstitute.map(
        (fee) => `${fee.type.id}-${fee.airport.id}`,
      ),
    );

    // Collect all duplicate items
    const duplicates: AirportTransferFeeItemDto[] = [];
    for (const dto of airportTransferDto) {
      const key = `${dto.typeId}-${dto.airportId}`;
      if (existingKeys.has(key)) {
        duplicates.push(dto);
      }
    }

    // If any duplicates found, throw/return error
    if (duplicates.length > 0) {
      // Example: throw error, or adapt to validation response as you need
      return true;
    }
    return false;
  }

  checkAirportTypeDtoDuplicates(
    airportTransferItems: AirportTransferFeeItemDto[],
  ): boolean {
    const seen = new Set<string>();
    for (const item of airportTransferItems) {
      const key = `${item.airportId}_${item.typeId}`;
      if (seen.has(key)) {
        return true;
      }
      seen.add(key);
    }
    return false;
  }

  async findAllFees() {
    return await this.airportTransferFeeRepo.find();
  }

  async findFee(id: string) {
    return await this.airportTransferFeeRepo.findOne({
      where: { id: id },
      relations: { type: true, currency: true, airport: true },
    });
  }

  async findAirportFeesOfBranch(
    instituteBranchId: string,
    limit: number,
    offset: number,
  ) {
    const [items, total] = await this.airportTransferFeeRepo.findAndCount({
      where: { instituteBranch: { id: instituteBranchId } },
      relations: { type: true, currency: true, airport: true },
      take: limit,
      skip: (offset - 1) * limit,
      order: { createdDate: 'DESC' },
    });

    return new PaginationResponseDto(items, total, items.length, offset);
  }

  async updateAirportFee(id: string, updateDto: UpdateAirportTransferFeeDto) {
    const fee = await this.airportTransferFeeRepo.findOne({
      where: { id: id },
    });
    if (!fee)
      throw new HttpException('Airport fee not found', HttpStatus.NOT_FOUND);

    // const { instituteBranchId, fees } = updateDto;

    // Object.assign(fee, fees);

    const { typeId, currencyId, airportId } = updateDto;

    if (typeId) fee.type = { id: typeId } as any;
    if (currencyId) fee.currency = { id: currencyId } as any;
    if (airportId) fee.airport = { id: airportId } as any;

    return await this.airportTransferFeeRepo.save(fee);
  }

  async removeAirportFee(id: string) {
    const fee = await this.airportTransferFeeRepo.findOne({
      where: { id: id },
    });
    if (!fee)
      throw new HttpException('Airport fee not found', HttpStatus.NOT_FOUND);

    return await this.airportTransferFeeRepo.softDelete(fee.id);
  }

  async visibilityToggle(id: string) {
    const airportTransferFee = await this.airportTransferFeeRepo.findOne({
      where: { id: id },
    });
    if (!airportTransferFee)
      throw new HttpException(
        'airport-transfer-Fee not found',
        HttpStatus.NOT_FOUND,
      );

    airportTransferFee.visibility = !airportTransferFee.visibility;
    return this.airportTransferFeeRepo.save(airportTransferFee);
  }
}
