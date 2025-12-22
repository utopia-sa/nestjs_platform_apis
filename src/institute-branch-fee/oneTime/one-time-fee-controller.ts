import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { OneTimeFeeService } from './one-time-fee-service';
import { CreateOneTimeFeeTypeDto } from './dto/create-one-time-fee-type.dto';
import { UpdateOneTimeTypeDto } from './dto/update-one-time-fee-type.dto';
import { CreateOneTimeFeeDto } from './dto/create-one-time-fee.dto';
import { UpdateOneTimeFeeDto } from './dto/update-one-time-fee.dto';
import { ApiOperation } from '@nestjs/swagger';

@Controller('one-time-fee')
export class OneTimeFeeController {
  constructor(private oneTimeService: OneTimeFeeService) { }

  ////// one time fee types endpoints //////

  @Post('/feetype')
  @ApiOperation({ summary: 'create a new one time fee type' },)
  async createOneTimeTypeFee(
    @Body() createOneTimeType: CreateOneTimeFeeTypeDto,
  ) {
    return await this.oneTimeService.createOneTimeType(createOneTimeType);
  }

  @Get('/feetype')
  @ApiOperation({ summary: 'get all the fee types' },)
  async findAllFeeTypes() {
    return await this.oneTimeService.findAllFeeTypes();
  }

  @Patch('/feetype:id')
  @ApiOperation({ summary: 'update the fee type' },)
  async updateOneTimeType(
    @Param('id') id: string,
    @Body() updateOneTimeTypeDto: UpdateOneTimeTypeDto,
  ) {
    return await this.oneTimeService.updateOneTimeTypes(
      id,
      updateOneTimeTypeDto,
    );
  }

  @Delete('/feetype:id')
  @ApiOperation({ summary: 'delete the fee type' },)
  async removeOneTimeType(@Param('id') id: string) {
    return await this.oneTimeService.removeOneTimeType(id);
  }

  ////// one time fee end points //////

  @Post('/fee')
  @ApiOperation({ summary: 'create a new fee' },)
  async createOneTimeFee(@Body() createOneTimeFeeDto: CreateOneTimeFeeDto) {
    return await this.oneTimeService.createOneTimeFee(createOneTimeFeeDto);
  }

  @Get('/fee')
  @ApiOperation({ summary: 'fetch all the fees' },)
  async findAllFees() {
    return await this.oneTimeService.findAllFees();
  }

  @Patch('/fee:id')
  @ApiOperation({ summary: 'update the fee' },)
  async updateOneTimeFee(
    @Param('id') id: string,
    @Body() updateOneTimeFeeDto: UpdateOneTimeFeeDto,
  ) {
    return await this.oneTimeService.updateOneTimeFee(id, updateOneTimeFeeDto);
  }

  @Delete('/fee:id')
  @ApiOperation({ summary: 'delete the fee' },)
  async removeOneTimeFee(@Param('id') id: string) {
    return await this.oneTimeService.removeOneTimeFee(id);
  }
}
