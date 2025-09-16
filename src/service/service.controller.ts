import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ServiceService } from './service.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { Roles } from 'src/auth/decorators/role.decorator';

@Controller('service')
export class ServiceController {
  constructor(private serviceService: ServiceService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createService(
    @Body() serviceDto: CreateServiceDto,
    @User() user: JwtPayload,
  ) {
    return this.serviceService.createService(serviceDto, user);
  }
}
