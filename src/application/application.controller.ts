import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ApplicationService } from './application.service';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { RoleEnum } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { CreateApplicationDto } from './dto/create-application.dto';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { User } from '../auth/decorators/user.decorator';

@Controller('application')
export class ApplicationController {
  constructor(private applicationService: ApplicationService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR, RoleEnum.USER)
  createApplication(
    @Body() applicationDto: CreateApplicationDto,
    @User() user: JwtPayload,
  ) {
    return this.applicationService.createApplication(applicationDto, user);
  }

  @Get('all')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  getApplications() {
    return this.applicationService.getAllApplications();
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  getPendingApplications() {
    return this.applicationService.getPendingApplications();
  }
}
