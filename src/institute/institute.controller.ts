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
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiExtraModels,
  ApiQuery,
} from '@nestjs/swagger';
import { UpdateInstituteDto } from './dto/update-institute.dto';
import { Public } from 'src/auth/decorators/public.decorator';
import { CacheInterceptor } from '@nestjs/cache-manager';

@Controller('institute')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
@ApiBearerAuth('Authorization')
@ApiExtraModels(CreateInstituteDto)
export class InstituteController {
  constructor(private instituteService: InstituteService) {}

  @Post()
  @UseInterceptors(FileInterceptor('logo'))
  @ApiBody({ type: CreateInstituteDto })
  createInstitute(
    @User() user: JwtPayload,
    @Body() instituteInfo: CreateInstituteDto,
  ) {
    return this.instituteService.createInstitute(instituteInfo, user);
  }

  @Post(':id/logo')
  @UseInterceptors(FileInterceptor('logo'))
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
  getDeletedInstitutes() {
    return this.instituteService.getDeletedInstitutes();
  }

  @Get('Partners')
  @Public()
  @UseInterceptors(CacheInterceptor)
  getPartners() {
    return this.instituteService.getPartners();
  }

  @Get(':id')
  getInstituteById(@Param('id') id: string) {
    return this.instituteService.getInstituteById(id);
  }

  @Get()
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({
    name: 'searchString',
    required: false,
    type: String,
    example: 'institute name',
  })
  @ApiQuery({
    name: 'visibility',
    required: false,
    type: Boolean,
    example: true,
  })
  getInstitutes(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
    @Query('visibility') visibility?: boolean,
  ) {
    return this.instituteService.getInstitutes(
      limit,
      offset,
      searchString,
      visibility,
    );
  }

  @Delete('multiple')
  deleteInstitutes(@Body() deleteInstituteDto: DeleteInstitutesDto) {
    return this.instituteService.deleteMultipleInstitutes(deleteInstituteDto);
  }

  @Delete(':id')
  deleteInstitute(@Param('id') id: string) {
    return this.instituteService.deleteInstitute(id);
  }

  @Patch(':id')
  @ApiBody({ type: UpdateInstituteDto })
  updateInstitute(@Param('id') id: string, @Body() body: UpdateInstituteDto) {
    // Implement update logic here
    return this.instituteService.updateInstitute(id, body);
  }
}
