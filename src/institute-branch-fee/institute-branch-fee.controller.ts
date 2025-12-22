import { Controller, Post, Body, Param, Get } from "@nestjs/common";
// import { CreateFeeNameDto } from "./dto/create-fee-name.dto";
// import { CreateFeeTypeDto } from "./dto/create-fee-type.dto";
import { FeeTypeService } from "./institute-branch-fee.service";


@Controller('fee-types')
export class FeeTypeController {
  constructor(private readonly feeTypeService: FeeTypeService) { }

  @Post()
  // async createFeeType(@Body() dto: CreateFeeTypeDto) {
  //   return await this.feeTypeService.createFeeType(dto.type, dto.description, dto.descriptionAr);
  // }

  // @Post(':id/names')
  // async addNameToFeeType(
  //   @Param('id') id: string,
  //   @Body() dto: CreateFeeNameDto,
  // ) {
  //   return await this.feeTypeService.addNameToFeeType(id, dto.name);
  // }

  @Get(':id')
  async getFeeType(@Param('id') id: string) {
    return await this.feeTypeService.getFeeTypeWithNames(id);
  }
}