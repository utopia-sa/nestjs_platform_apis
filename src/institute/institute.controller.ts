import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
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
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBody,
  ApiConsumes,
  ApiExtraModels,
  ApiQuery,
} from '@nestjs/swagger';
import { UpdateInstituteDto } from './dto/update-institute.dto';

@Controller('institute')
@ApiExtraModels(CreateInstituteDto)
export class InstituteController {
  constructor(private instituteService: InstituteService) {}

  @Post()
  @UseInterceptors(FileInterceptor('logo'))
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  @ApiBody({ type: CreateInstituteDto })
  createInstitute(
    @User() user: JwtPayload,
    @Body() instituteInfo: CreateInstituteDto,
  ) {
    return this.instituteService.createInstitute(instituteInfo, user);
  }

  @Post(':id/logo')
  @UseInterceptors(FileInterceptor('logo'))
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Logo image file',
    schema: {
      type: 'object',
      properties: {
        logo: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  uploadLogo(
    @Param('id') id: string,
    @UploadedFile() logo: Express.Multer.File,
  ) {
    // @User() user: JwtPayload,
    return this.instituteService.uploadLogo(id, logo);
  }

  @Get('deleted')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getDeletedInstitutes() {
    return this.instituteService.getDeletedInstitutes();
  }
  @Get('Partners')
  getPartners() {
    return this.instituteService.getPartners();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getInstituteById(@Param('id') id: string) {
    return this.instituteService.getInstituteById(id);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  getInstitutes(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    return this.instituteService.getInstitutes(limit, offset);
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
  @ApiBody({ type: UpdateInstituteDto })
  updateInstitute(@Param('id') id: string, @Body() body: UpdateInstituteDto) {
    // Implement update logic here
    return this.instituteService.updateInstitute(id, body);
  }
}
