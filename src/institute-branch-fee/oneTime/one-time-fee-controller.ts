import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from "@nestjs/common";
import { OneTimeFeeService } from "./one-time-fee-service";
import { CreateOneTimeFeeTypeDto } from "./dto/create-one-time-fee-type.dto";
import { UpdateOneTimeTypeDto } from "./dto/update-one-time-fee-type.dto";
import { CreateOneTimeFeeDto } from "./dto/create-one-time-fee.dto";
import { UpdateOneTimeFeeDto } from "./dto/update-one-time-fee.dto";

@Controller('one-time-fee')
export class OneTimeFeeController {
    constructor(private oneTimeService: OneTimeFeeService) { }


    ////// one time fee types endpoints //////


    @Post('/feetype')
    async createOneTimeTypeFee(@Body() createOneTimeType: CreateOneTimeFeeTypeDto) {
        return await this.oneTimeService.createOneTimeType(createOneTimeType)
    }

    @Get('/feetype')
    async findAllFeeTypes() {
        return await this.oneTimeService.findAllFeeTypes();
    }

    @Patch('/feetype:id')
    async updateOneTimeType(@Param('id') id: string, @Body() updateOneTimeTypeDto: UpdateOneTimeTypeDto) {
        return await this.oneTimeService.updateOneTimeTypes(id, updateOneTimeTypeDto);
    }

    @Delete('/feetype:id')
    async removeOneTimeType(@Param('id') id: string) {
        return await this.oneTimeService.removeOneTimeType(id);
    }


    ////// one time fee end points //////


    @Post('/fee')
    async createOneTimeFee(@Body() createOneTimeFeeDto: CreateOneTimeFeeDto) {
        return await this.oneTimeService.createOneTimeFee(createOneTimeFeeDto)
    }

    @Get('/fee')
    async findAllFees() {
        return await this.oneTimeService.findAllFees();
    }

    @Patch('/fee:id')
    async updateOneTimeFee(@Param('id') id: string, @Body() updateOneTimeFeeDto: UpdateOneTimeFeeDto) {
        return await this.oneTimeService.updateOneTimeFee(id, updateOneTimeFeeDto);
    }

    @Delete('/fee:id')
    async removeOneTimeFee(@Param('id') id: string) {
        return await this.oneTimeService.removeOneTimeFee(id);
    }
}