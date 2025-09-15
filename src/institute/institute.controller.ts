import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CreateInstituteDto } from './dto/create-institute.dto';
import { InstituteService } from './institute.service';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/pyload/jwt.payload';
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
  async createInstitute(
    @User() user: JwtPayload,
    @Body() instituteInfo: CreateInstituteDto,
  ) {
    // console.log('User Info from JWT:', user);
    // return user;
    return await this.instituteService.createInstitute(instituteInfo, user);
  }
}
