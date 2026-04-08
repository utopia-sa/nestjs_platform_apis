import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { QuotationsService } from './quotations.service';
import { CreateQuotationDto } from './dto/create-quotation.dto';
import { UpdateQuotationDto } from './dto/update-quotation.dto';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { Roles } from '../auth/decorators/role.decorator';
import { B2C_ROLES, B2B_ROLES } from '../user/role.enum';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { OptionalAuthGuard } from '../auth/guards/optional.guard';
import { Public } from '../auth/decorators/public.decorator';

@ApiTags('quotations')
@Controller('quotations')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('Authorization')
export class QuotationsController {
  constructor(private readonly quotationsService: QuotationsService) {}

  @Post()
  @ApiBody({ type: CreateQuotationDto })
  // @UseGuards(OptionalAuthGuard)
  // @Roles(B2C_ROLES.ADMIN, B2B_ROLES.ADMIN)
  // @Public()
  // @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(B2C_ROLES.ADMIN, B2B_ROLES.ADMIN, B2B_ROLES.AGENT)
  create(
    @User() userInfo: JwtPayload,
    @Body() createQuotationDto: CreateQuotationDto,
  ) {
    return this.quotationsService.create(userInfo, createQuotationDto);
  }

  @Get()
  findAll() {
    return this.quotationsService.findAll();
  }

  @Get(':id')
  @Public()
  findOne(@Param('id') id: string) {
    return this.quotationsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateQuotationDto: UpdateQuotationDto,
  ) {
    return this.quotationsService.update(id, updateQuotationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.quotationsService.remove(id);
  }

  @Post(':id/convert-to-order')
  convertToOrder(@Param('id') id: string) {
    return this.quotationsService.convertToOrder(id);
  }
}
