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
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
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
