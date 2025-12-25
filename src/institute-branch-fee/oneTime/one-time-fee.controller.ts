import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { OneTimeFeeService } from './one-time-fee.service';
import { CreateOneTimeFeeTypeDto } from './dto/create-one-time-fee-type.dto';
import { UpdateOneTimeTypeDto } from './dto/update-one-time-fee-type.dto';
import { CreateOneTimeFeeDto } from './dto/create-one-time-fee.dto';
import { UpdateOneTimeFeeDto } from './dto/update-one-time-fee.dto';
import { ApiBody, ApiExcludeEndpoint, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateSessionalFeeDto } from '../sessional/dto/create-sessional-fee.dto';

@ApiTags('InstituteBranches/oneTimeFees')
@Controller('institute-branches/one-time-fee')
export class OneTimeFeeController {
  constructor(private oneTimeService: OneTimeFeeService) { }

  ////// one time fee types endpoints //////

  @Get('/fee-type')
  @ApiOperation({ summary: 'get all the fee types' })
  // @ApiExcludeEndpoint()
  async findAllFeeTypes() {
    return await this.oneTimeService.findAllFeeTypes();
  }

  @Post('/fee-type')
  @ApiOperation({ summary: 'create a new fee type' })
  @ApiExcludeEndpoint()
  async createOneTimeTypeFee(
    @Body() createOneTimeType: CreateOneTimeFeeTypeDto,
  ) {
    return await this.oneTimeService.createOneTimeType(createOneTimeType);
  }

  @Patch('/fee-type:id')
  @ApiOperation({ summary: 'update the fee type' })
  @ApiExcludeEndpoint()
  async updateOneTimeType(
    @Param('id') id: string,
    @Body() updateOneTimeTypeDto: UpdateOneTimeTypeDto,
  ) {
    return await this.oneTimeService.updateOneTimeTypes(
      id,
      updateOneTimeTypeDto,
    );
  }

  @Delete('/fee-type:id')
  @ApiOperation({ summary: 'delete the fee type' })
  @ApiExcludeEndpoint()
  async removeOneTimeType(@Param('id') id: string) {
    return await this.oneTimeService.removeOneTimeType(id);
  }

  ////// one time fee end points //////

  @Post()
  @ApiOperation({ summary: 'create a new fee' })
  @ApiBody({ type: [CreateSessionalFeeDto] })
  async createOneTimeFee(@Body() createOneTimeFeeArray: CreateOneTimeFeeDto[]) {
    return await this.oneTimeService.createOneTimeFee(createOneTimeFeeArray);
  }

  @Get()
  @ApiOperation({ summary: 'fetch all the fees' })
  async findAllFees() {
    return await this.oneTimeService.findAllFees();
  }

  @Patch(':id')
  @ApiOperation({ summary: 'update the fee' })
  async updateOneTimeFee(
    @Param('id') id: string,
    @Body() updateOneTimeFeeDto: UpdateOneTimeFeeDto,
  ) {
    return await this.oneTimeService.updateOneTimeFee(id, updateOneTimeFeeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'delete the fee' })
  async removeOneTimeFee(@Param('id') id: string) {
    return await this.oneTimeService.removeOneTimeFee(id);
  }
}
