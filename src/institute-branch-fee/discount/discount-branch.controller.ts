import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { DiscountBranchService } from './discount-branch.service';
import { CreateDiscountBranchDto } from './dto/create-discount-branch.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { UpdateDiscountBranchDto } from './dto/update-discount-branch.dto';
import { Roles } from '../../auth/decorators/role.decorator';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { RolesGuard } from '../../auth/guards/role.guard';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../../user/role.enum';

@Controller('institute-branches/discount-fees')
@ApiTags('InstituteBranches/DiscountFee')
@ApiBearerAuth('Authorization')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
export class DiscountBranchController {
  constructor(private readonly discountService: DiscountBranchService) {}

  @Post()
  async create(@Body() createDiscountDto: CreateDiscountBranchDto) {
    return this.discountService.createDiscount(createDiscountDto);
  }

  @Get('institute-branch/:instituteBranchId')
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  async findByInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.discountService.findDiscountsByInstitute(
      instituteBranchId,
      limit,
      offset,
    );
  }

  @Get(':id')
  @ApiParam({ name: 'id', required: true })
  getDiscount(@Param('id') id: string) {
    return this.discountService.getDiscountById(id);
  }

  @Patch(':id')
  @ApiBody({ type: UpdateDiscountBranchDto })
  update(
    @Param('id') discountId: string,
    @Body() updateDiscountDto: UpdateDiscountBranchDto,
  ) {
    return this.discountService.updateDiscount(discountId, updateDiscountDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'delete discount' })
  async removeDiscount(@Param('id') id: string) {
    return await this.discountService.removeDiscount(id);
  }

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the discount to hide/show',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.discountService.visibilityToggle(id);
  }
}
