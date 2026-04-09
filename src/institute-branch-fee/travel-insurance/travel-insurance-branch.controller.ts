// ... existing imports ...
import {
  Controller,
  Post,
  Body,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Query,
  UseGuards,
  Patch,
} from '@nestjs/common';

import { CreateTravelInsuranceDto } from './dto/create-travel-insurance.dto';
import { TravelInsuranceService } from './travel-insurance-branch.service';
import {
  ApiBearerAuth,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { Roles } from '../../auth/decorators/role.decorator';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { RolesGuard } from '../../auth/guards/role.guard';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../../user/role.enum';
import { UpdateTravelInsuranceDto } from './dto/update-travel-insurance.dto';

@ApiTags('InstituteBranches/TravelInsuranceFees')
@Controller('institute-branches/travel-insurance')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
export class TravelInsuranceController {
  constructor(
    private readonly travelInsuranceService: TravelInsuranceService,
  ) {}

  @Post()
  @ApiBody({ type: CreateTravelInsuranceDto })
  async create(@Body() dto: CreateTravelInsuranceDto) {
    return this.travelInsuranceService.createTravelInsurance(dto);
  }

  @Get('institute-branch/:instituteBranchId')
  @ApiParam({
    name: 'instituteBranchId',
    type: String,
    description: 'Unique identifier of the institute branch',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  async findByInstituteBranch(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.travelInsuranceService.findByInstituteBranch(
      instituteBranchId,
      limit,
      offset,
    );
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true })
  async findById(@Param('id') id: string) {
    return this.travelInsuranceService.findById(id);
  }

  @Patch(':id')
  @ApiBody({ type: UpdateTravelInsuranceDto })
  update(@Param('id') id: string, @Body() updateDto: UpdateTravelInsuranceDto) {
    return this.travelInsuranceService.updateTravelInsurance(id, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.travelInsuranceService.remove(id);
  }

  @Post(':id/toggle-visibility')
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the travel insurane fee',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.travelInsuranceService.visibilityToggle(id);
  }
}
