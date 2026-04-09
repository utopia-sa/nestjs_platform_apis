import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './services/orders.service';
import { OrderCreationService } from './services/order-creation.service';
import { User } from '../auth/decorators/user.decorator';

import { JwtPayload } from '../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { Roles } from '../auth/decorators/role.decorator';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../user/role.enum';
import { ApiBearerAuth, ApiBody, ApiParam } from '@nestjs/swagger';
import { CreatePackageOrderDto } from './dto/create-package-order.dto';
import { PaginationSearchDto } from '../common/dto/pagination-search.dto';
import { OptionalAuthGuard } from '../auth/guards/optional.guard';
import { Public } from '../auth/decorators/public.decorator';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
@ApiBearerAuth('Authorization')
export class OrdersController {
  constructor(
    private readonly orderService: OrdersService,
    private readonly orderCreationService: OrderCreationService,
  ) {}

  @Post()
  @ApiBody({ type: CreatePackageOrderDto })
  @Public()
  @UseGuards(OptionalAuthGuard)
  createPackageOrder(
    @User() userInfo: JwtPayload,
    @Body() packageOrderDto: CreatePackageOrderDto,
  ) {
    return this.orderCreationService.createPackageOrder(
      userInfo,
      packageOrderDto,
    );
  }

  @Get('all')
  getOrdersOfInstituteBranch(@Query() query: PaginationSearchDto) {
    return this.orderService.getAllOrders(query);
  }

  @Get('instituteBranch/:id')
  getOrders(@Param('id') id: string, @Query() query: PaginationSearchDto) {
    return this.orderService.getOrdersByInstituteBranch(id, query);
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    example: 'd55518f3-d9f8-4324-b139-bce6679ca2cb?offset',
  })
  getOrder(@Param('id') id: string) {
    return this.orderService.getOrder(id);
  }
}
