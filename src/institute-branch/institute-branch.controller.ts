import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { InstituteBranchesService } from './institute-branch.service';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
import { ApiBody, ApiConsumes, ApiQuery } from '@nestjs/swagger';
import { UploadVideoDto } from './dto/upload-video.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Public } from 'src/auth/decorators/public.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { UploadVideoArrayDto } from './dto/upload-videos-array.dto';

@Controller('i-branches')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
export class InstituteBranchesController {
  constructor(private branchService: InstituteBranchesService) {}

  @Get('countries')
  getCountriesOfInstitutes() {
    return this.branchService.getCountriesOfInstitutes();
  }

  @Get(':id')
  getInstituteBranchesById(@Param('id') id: string) {
    return this.branchService.getBranches(id);
  }

  @Post(':instituteId')
  @ApiBody({ type: [CreateInstituteBranchDto] })
  addBranchToInstitute(
    @Param('instituteId') instituteId: string,
    @Body() branches: CreateInstituteBranchDto[],
  ) {
    return this.branchService.addBranch(instituteId, branches);
  }

  @Get(':branchId')
  @Public()
  @ApiQuery({ name: 'limit', required: false, type: Number, description: '10' })
  @ApiQuery({ name: 'offset', required: false, type: Number, description: '1' })
  @ApiQuery({ name: 'searchString', required: false, type: String })
  @ApiQuery({ name: 'visibility', required: false, type: Boolean })
  async getInstitueteBranches(
    @Param('branchId') branchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
    @Query('visibility') visibility?: boolean,
  ) {
    return await this.branchService.getAllBranches(
      branchId,
      limit,
      offset,
      searchString,
      visibility,
    );
  }

  @Post(':branchId/videos')
  @ApiBody({ type: UploadVideoArrayDto })
  uploadVideos(
    @Param('branchId') branchId: string, // Or number, as appropriate
    @Body() videosArray: UploadVideoArrayDto,
  ) {
    return this.branchService.uploadVideos(branchId, videosArray);
  }

  @Post(':branchId/images')
  @UseInterceptors(FilesInterceptor('images', 10)) // up to 10 images; adjust as needed
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Multiple image files',
    schema: {
      type: 'object',
      properties: {
        images: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  async uploadImages(
    @Param('branchId') branchId: string,
    @UploadedFiles() images: Express.Multer.File[],
    @User() user: JwtPayload,
  ) {
    // Your implementation, e.g.:
    return this.branchService.uploadImagesToImageKit(user, branchId, images);
  }
}
