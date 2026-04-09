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
  UseGuards,
} from '@nestjs/common';
import { OneTimeFeeService } from './one-time-fee.service';
import { CreateOneTimeFeeTypeDto } from './dto/create-one-time-fee-type.dto';
import { UpdateOneTimeTypeDto } from './dto/update-one-time-fee-type.dto';
import { CreateOneTimeFeeDto } from './dto/create-one-time-fee.dto';
import { UpdateOneTimeFeeDto } from './dto/update-one-time-fee.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiExcludeEndpoint,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateSessionalFeeDto } from '../sessional/dto/create-sessional-fee.dto';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { Roles } from '../../auth/decorators/role.decorator';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../../user/role.enum';
import { RolesGuard } from '../../auth/guards/role.guard';

@ApiTags('InstituteBranches/oneTimeFees')
@Controller('institute-branches/one-time-fee')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
export class OneTimeFeeController {
  constructor(private oneTimeService: OneTimeFeeService) {}

  ////// one time fee types endpoints //////

  @Get('/type')
  @ApiOperation({ summary: 'get all the fee types' })
  // @ApiExcludeEndpoint()
  async findAllFeeTypes() {
    return await this.oneTimeService.findAllFeeTypes();
  }

  @Post('/type')
  @ApiOperation({ summary: 'create a new fee type' })
  @ApiExcludeEndpoint()
  async createOneTimeTypeFee(
    @Body() createOneTimeType: CreateOneTimeFeeTypeDto,
  ) {
    return await this.oneTimeService.createOneTimeType(createOneTimeType);
  }

  @Patch('/type:id')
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

  @Delete('/type:id')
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

  @Get('institute-branch/:instituteBranchId')
  @UseGuards(JwtAuthGuard)
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiOperation({
    summary: 'fetch all the fees for a specific institute branch',
  })
  async findAllFeesByInstituteBranch(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return await this.oneTimeService.findOneTimeFeesOfBranch(
      instituteBranchId,
      limit,
      offset,
    );
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findFeeById(@Param('id') feeId: string) {
    return await this.oneTimeService.findFee(feeId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'update the one time fee' })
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

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the course to delete',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.oneTimeService.visibilityToggle(id);
  }
}
