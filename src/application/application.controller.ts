import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApplicationService } from './application.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { CreateApplicationDto } from './dto/create-application.dto';

import { Public } from '../auth/decorators/public.decorator';

@Controller('application')
export class ApplicationController {
  constructor(private applicationService: ApplicationService) {}

  @Post()
  @Public()
  createApplication(@Body() applicationDto: CreateApplicationDto) {
    return this.applicationService.createApplication(applicationDto);
  }

  @Get('all')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  getApplications() {
    return this.applicationService.getAllApplications();
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  getPendingApplications() {
    return this.applicationService.getPendingApplications();
  }
}
