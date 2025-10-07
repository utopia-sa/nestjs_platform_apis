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
import { ServiceService } from './service.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { RolesGuard } from '../auth/guards/role.guard';
import { RoleEnum } from '../user/role.enum';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { Roles } from '../auth/decorators/role.decorator';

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

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  deleteService(@Param('id') id: string) {
    return this.serviceService.deleteService(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateService(@Param('id') id: string, @Body() serviceDto: UpdateServiceDto) {
    return this.serviceService.updateService(id, serviceDto);
  }
  @Get('public')
  getPublicServices() {
    return this.serviceService.getPublicServices();
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getServices() {
    return this.serviceService.getServices();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getServiceById(@Param('id') id: string) {
    return this.serviceService.getServiceById(id);
  }
}
