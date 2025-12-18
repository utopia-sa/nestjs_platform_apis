import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { InstituteBranchFeeService } from './institute-branch-fee.service';
import { CreateOneTimeFeeDto } from './dto/one-time-fee/create-one-time-fee.dto';
import { CreateSupplementFeeDto } from './dto/sessional-fee/create-supplement-fee.dto';
import { CreateOneTimeFeeTypeDto } from './dto/one-time-fee/create-one-time-fee-type.dto';
import { ApiBody, ApiExcludeEndpoint } from '@nestjs/swagger';
import { CreateSupplementFeeTypeDto } from './dto/sessional-fee/create-supplement-fee-type.dto';

@Controller('institute-branch-fee')
export class InstituteBranchFeeController {
  constructor(private InstituteBranchFeeService: InstituteBranchFeeService) {}
  // One Time Fee
  @Post('one-time-fee-types')
  @ApiBody({ type: CreateOneTimeFeeTypeDto })
  @ApiExcludeEndpoint()
  createOneTimeFeeType(
    @Body() createOneTimeFeeTypeDto: CreateOneTimeFeeTypeDto,
  ) {
    console.log(createOneTimeFeeTypeDto);
    return this.InstituteBranchFeeService.createOneTimeFeeType(
      createOneTimeFeeTypeDto,
    );
  }

  @Get('one-time-fee-types')
  getOneTimeFeeTypes() {
    return this.InstituteBranchFeeService.getOneTimeFeeTypes();
  }

  @Post('one-time-fee/:branchId')
  @ApiBody({ type: [CreateOneTimeFeeDto] })
  createOneTimeFee(
    @Param('branchId') branchId: string,
    @Body() createOneTimeFeeDtoArray: CreateOneTimeFeeDto[],
  ) {
    return this.InstituteBranchFeeService.createOneTimeFee(
      branchId,
      createOneTimeFeeDtoArray,
    );
  }

  // Supplement Fee

  @Post('supplement-fee-types')
  @ApiBody({ type: CreateSupplementFeeTypeDto })
  @ApiExcludeEndpoint()
  createSupplementFeeType(
    @Body() createSupplementFeeTypeDto: CreateSupplementFeeTypeDto,
  ) {
    return this.InstituteBranchFeeService.createSupplementFeeType(
      createSupplementFeeTypeDto,
    );
  }

  @Get('supplement-fee-types')
  getSupplementFeeTypes() {
    return this.InstituteBranchFeeService.getSupplementFeeTypes();
  }

  @Post('supplement-fee/:branchId')
  createSupplementFee(
    @Param('branchId') branchId: string,
    @Body() createSupplementFeeDtoArray: CreateSupplementFeeDto[],
  ) {
    return this.InstituteBranchFeeService.createSupplementFee(
      branchId,
      createSupplementFeeDtoArray,
    );
  }

  // @Post('supplement-fee/:branchId')
  // createSupplementFee(
  //   @Param('branchId') branchId: string,
  //   @Body() createSupplementFeeDtoArray: CreateSupplementFeeDto[],
  // ) {
  //   return this.InstituteBranchFeeService.createSupplementFee(
  //     branchId,
  //     createSupplementFeeDtoArray,
  //   );
  // }
}
