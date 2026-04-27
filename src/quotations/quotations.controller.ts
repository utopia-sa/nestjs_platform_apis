import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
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
import { RoleEnum } from '../user/role.enum';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { OptionalAuthGuard } from '../auth/guards/optional.guard';
import { Public } from '../auth/decorators/public.decorator';
import { DenyRoles } from 'src/auth/decorators/deny-roles.decorator';
import { PaginationQueryDto } from 'src/common';
import { QuotationStatusFilterAndPaginationDto } from './dto/query/quotation-status-filter-and-pagination.dto';

@ApiTags('quotations')
@Controller('quotations')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('Authorization')
@Roles(RoleEnum.ADMIN)
export class QuotationsController {
  constructor(private readonly quotationsService: QuotationsService) {}

  @Post()
  @ApiBody({ type: CreateQuotationDto })
  @Roles(RoleEnum.AGENT, RoleEnum.ORGANIZATION_ADMIN)
  @DenyRoles(RoleEnum.ADMIN, RoleEnum.USER)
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

  @Get('user')
  @Roles(RoleEnum.AGENT, RoleEnum.ORGANIZATION_ADMIN)
  @DenyRoles(RoleEnum.ADMIN, RoleEnum.USER)
  findAllByUser(
    @User() user: JwtPayload,
    @Query() query: QuotationStatusFilterAndPaginationDto,
  ) {
    return this.quotationsService.findAllByUserId(user, query);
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
  @Public()
  convertToOrder(@Param('id') id: string) {
    return this.quotationsService.convertToOrder(id);
  }

  @Post(':id/cancel')
  @Roles(RoleEnum.AGENT, RoleEnum.ORGANIZATION_ADMIN)
  @DenyRoles(RoleEnum.ADMIN, RoleEnum.USER)
  rejectQuotation(@User() user: JwtPayload, @Param('id') id: string) {
    return this.quotationsService.rejectQuotation(user, id);
  }
}
