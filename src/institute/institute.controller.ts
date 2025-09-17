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
import { CreateInstituteDto } from './dto/create-institute.dto';
import { InstituteService } from './institute.service';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RolesGuard } from 'src/auth/guards/role.guard';

@Controller('institute')
export class InstituteController {
  constructor(private instituteService: InstituteService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createInstitute(
    @User() user: JwtPayload,
    @Body() instituteInfo: CreateInstituteDto,
  ) {
    // console.log(user);
    // return user;
    return this.instituteService.createInstitute(instituteInfo, user);
  }

  @Get('deleted')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getDeletedInstitutes() {
    return this.instituteService.getDeletedInstitutes();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getInstituteById(@Param('id') id: string) {
    return this.instituteService.getInstituteById(id);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getInstitutes() {
    return this.instituteService.getInstitutes();
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  deleteInstitute(@Param('id') id: string) {
    return this.instituteService.deleteInstitute(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateInstitute(
    @Param('id') id: string,
    @Body() body: Partial<CreateInstituteDto>,
  ) {
    // Implement update logic here
    return this.instituteService.updateInstitute(id, body);
  }
}
