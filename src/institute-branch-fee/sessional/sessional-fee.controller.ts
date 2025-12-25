import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { SessionalFeeService } from './sessional-fee.service';
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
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
  async createSessionalFeeType(
    @Body() createSessionalType: CreateSessionalFeeTypeDto,
  ) {
    return await this.sessionalService.createSessionalFeeType(
      createSessionalType,
    );
  }

  @Get('/type')
  @ApiOperation({ summary: 'get all the seesional fee types' })
  async getAllSessionalTypes() {
    return await this.sessionalService.getAllSessionalTypes();
  }

  @Patch('/type/:id')
  @ApiOperation({ summary: 'update the fee type' })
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
    return await this.sessionalService.createSessionalFee(
      createSessionalFeeArray,
    );
  }

  @Get('/fee')
  @ApiOperation({ summary: 'fetch all the sessional fees' })
  async getAllFees() {
    return await this.sessionalService.getAllFees();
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
