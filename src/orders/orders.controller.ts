import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { User } from 'src/auth/decorators/user.decorator';

import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { CreatePackageOrderDto } from './dto/create-package-order.dto';
import { Public } from 'src/auth/decorators/public.decorator';

@Controller('orders')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.USER)
@ApiBearerAuth('Authorization')
export class OrdersController {
  constructor(private orderService: OrdersService) {}

  @Post('package')
  @ApiBody({ type: CreatePackageOrderDto })
  // @Public()
  createPackageOrder(
    @User() userInfo: JwtPayload,
    @Body() packageOrderDto: CreatePackageOrderDto,
  ) {
    return this.orderService.createPackageOrderDto(userInfo, packageOrderDto);
  }

  // @Post('custom-package')
  // @ApiBody({ type: CreatePackageOrderDto })
  // createCustomPackageOrder(
  //   @User() userInfo: JwtPayload,
  //   @Body() packageOrderDto: CreatePackageOrderDto,
  // ) {
  //   return this.orderService.createPackageOrderDto(userInfo, packageOrderDto);
  // }

  //
}
