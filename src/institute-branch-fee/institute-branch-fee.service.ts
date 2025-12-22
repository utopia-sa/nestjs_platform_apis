import { Injectable, HttpException, HttpStatus } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
// import { FeeNameEntity } from "./entities/fee-name.entity";
// import { FeeTypeEntity } from "./entities/fee-types.entity";
// import { FEE_NAMES_BY_TYPE } from "./enums/fee-name.enum";
// import { FeeTypeEnum } from "./enums/fee-type.enum";

// fee-type.service.ts
@Injectable()
export class FeeTypeService {
  // constructor(
  //   @InjectRepository(FeeTypeEntity)
  //   private feeTypeRepo: Repository<FeeTypeEntity>,
  //   @InjectRepository(FeeNameEntity)
  //   private feeNameRepo: Repository<FeeNameEntity>,
  // ) { }

  // async createFeeType(type: FeeTypeEnum, description: string, descriptionAr: string) {
  //   const feeType = this.feeTypeRepo.create({ type, description, descriptionAr });
  //   return await this.feeTypeRepo.save(feeType);
  // }

  // async addNameToFeeType(feeType: FeeTypeEnum, name: string) {
  //   const feeType = await this.feeTypeRepo.findOne({ where: { feeType.: feeType } });
  //   if (!feeType) throw new HttpException('Fee type not found', HttpStatus.NOT_FOUND);

  //   // const validNames = FEE_NAMES_BY_TYPE[feeType.type];
  //   // if (!validNames.includes(name)) {
  //   //   throw new HttpException(
  //   //     `Invalid name "${name}" for fee type "${feeType.type}"`,
  //   //     HttpStatus.BAD_REQUEST
  //   //   );
  //   // }

  //   const feeName = this.feeNameRepo.create({ name });
  //   return await this.feeNameRepo.save(feeName);
  // }

  async getFeeTypeWithNames(feeType: string) {
    //   return await this.feeTypeRepo.findOne({
    //     where: { id: feeType },
    //     relations: ['names'],
    //   });
  }
}