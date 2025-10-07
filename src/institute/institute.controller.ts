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
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RoleEnum } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { RolesGuard } from '../auth/guards/role.guard';
import { DeleteInstitutesDto } from './dto/delete-multiple-institute.dto';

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

  @Get('Partners')
  getPartners() {
    return this.instituteService.getPartners();
  }

  @Delete('multiple')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  deleteInstitutes(@Body() deleteInstituteDto: DeleteInstitutesDto) {
    return this.instituteService.deleteMultipleInstitutes(deleteInstituteDto);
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
