import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Query,
  DefaultValuePipe,
  ParseIntPipe,
} from '@nestjs/common';
import { DiscountBranchService } from './discount-branch.service';
import { CreateDiscountBranchDto } from './dto/create-discount-branch.dto';
import { ApiQuery, ApiTags } from '@nestjs/swagger';

@Controller('institute-branches/discount-fees')
@ApiTags('InstituteBranches/DiscountFee')
export class DiscountBranchController {
  constructor(private readonly discountService: DiscountBranchService) {}

  @Post()
  async create(@Body() createDiscountDto: CreateDiscountBranchDto) {
    return this.discountService.createDiscount(createDiscountDto);
  }

  @Get(':instituteBranchId')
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
}
