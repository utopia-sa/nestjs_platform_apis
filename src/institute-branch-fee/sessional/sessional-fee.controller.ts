import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiBody,
  ApiExcludeEndpoint,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';

import { SessionalFeeService } from './sessional-fee.service';
import { CreateSessionalFeeTypeDto } from './dto/create-sessional-fee-type.dto';
import { UpdateSessionalFeeTypeDto } from './dto/update-sessional-fee-type.dto';
import { CreateSessionalFeeDto } from './dto/create-sessional-fee.dto';
import { UpdateSessionalFeeDto } from './dto/update-sessional-fee.dto';

@ApiTags('InstituteBranches/SessionalFees')
@Controller('institute-branches/sessional-fee')
export class SessionalFeeController {
  constructor(private sessionalService: SessionalFeeService) {}

  ///// sessional fee type endpoints //////

  @Post('/type')
  @ApiOperation({ summary: 'create a new sessional fee type' })
  @ApiExcludeEndpoint()
  async createSessionalFeeType(
    @Body() createSessionalType: CreateSessionalFeeTypeDto,
  ) {
    return await this.sessionalService.createSessionalFeeType(
      createSessionalType,
    );
  }

  @Get('/type')
  @ApiExcludeEndpoint()
  async getAllSessionalTypes() {
    return await this.sessionalService.getAllSessionalTypes();
  }

  @Patch('/type/:id')
  @ApiOperation({ summary: 'update the fee type' })
  @ApiExcludeEndpoint()
  async updateSessionalFeeType(
    @Param('id') id: string,
    @Body() updateSessionalFeeType: UpdateSessionalFeeTypeDto,
  ) {
    return await this.sessionalService.updateSessionalFeeType(
      id,
      updateSessionalFeeType,
    );
  }

  @Delete('/type/:id')
  @ApiOperation({ summary: 'delete the sessional type' })
  @ApiExcludeEndpoint()
  async removeSessionalType(@Param('id') id: string) {
    return await this.sessionalService.removeSessionalType(id);
  }

  ////// sessional fee endpoints //////

  @Post('/fee')
  @ApiOperation({ summary: 'create a new sessional fee' })
  @ApiBody({ type: [CreateSessionalFeeDto] })
  async createSessionalFee(
    @Body() createSessionalFeeArray: CreateSessionalFeeDto[],
  ) {
    console.log('Create Fee');
    return await this.sessionalService.createSessionalFee(
      createSessionalFeeArray,
    );
  }

  @Get('institute-branch/:instituteBranchId')
  @ApiParam({
    name: 'instituteBranchId',
    type: String,
    description:
      'Unique identifier of the institute branch whose accommodations are to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getAccommodationOfInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.sessionalService.getFeesOfInstitute(
      instituteBranchId,
      limit,
      offset,
    );
  }

  // @Get('/fee')
  // @ApiOperation({ summary: 'fetch all the sessional fees' })
  // async getAllFees() {
  //   return await this.sessionalService.getAllFees();
  // }

  @Get(':id')
  @ApiOperation({ summary: 'fetch all the sessional fees' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the sessional id to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  async getAllFees(@Param('id') id: string) {
    return await this.sessionalService.getFeeById(id);
  }

  @Patch('/fee/:id')
  @ApiOperation({ summary: 'update the sessional fee' })
  async updateSessionalFee(
    @Param('id') id: string,
    @Body() updateSessionalFee: UpdateSessionalFeeDto,
  ) {
    return await this.sessionalService.updateSessionalFee(
      id,
      updateSessionalFee,
    );
  }

  @Delete('/fee/:id')
  async removeSessionalFee(@Param('id') id: string) {
    return await this.sessionalService.removeSessionalFee(id);
  }
}
