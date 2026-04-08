import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { InstituteBranchesService } from './institute-branch.service';
import { InstituteBranchMediaService } from './institute-branch-media.service';
import { InstituteBranchSearchService } from './institute-branch-search.service';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiParam } from '@nestjs/swagger';

import { FilesInterceptor } from '@nestjs/platform-express';
import { Public } from '../auth/decorators/public.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { User } from '../auth/decorators/user.decorator';
import { RolesGuard } from '../auth/guards/role.guard';
import { B2C_ROLES, B2B_ROLES } from '../user/role.enum';
import { Roles } from '../auth/decorators/role.decorator';
import { UploadVideoArrayDto } from './dto/upload-videos-array.dto';
import { EditVideoDto } from './dto/edit-video.dto';
import { MoveImageDto } from './dto/arrange-image.dto';
import { searchQueryParamDto } from './dto/search-query.dto';
import { PaginationSearchVisibilityDto } from '../common/dto/pagination-search-visibility.dto';

@Controller('i-branches')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(B2C_ROLES.ADMIN, B2B_ROLES.ADMIN)
@ApiBearerAuth('Authorization')
export class InstituteBranchesController {
  constructor(
    private branchService: InstituteBranchesService,
    private branchMediaService: InstituteBranchMediaService,
    private branchSearchService: InstituteBranchSearchService,
  ) {}

  @Get('countries')
  getCountriesOfInstitutes() {
    return this.branchService.getCountriesOfInstitutes();
  }

  @Get('search')
  @Public()
  searchInstituteBranches(@Query() query: searchQueryParamDto) {
    return this.branchSearchService.searchPublicInstitute(query);
  }

  @Post(':instituteId')
  @ApiBody({ type: [CreateInstituteBranchDto] })
  addBranchToInstitute(
    @Param('instituteId') instituteId: string,
    @Body() branches: CreateInstituteBranchDto[],
  ) {
    return this.branchService.addBranch(instituteId, branches);
  }

  @Get(':id')
  @Public()
  getInstituteBranchesById(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.branchService.getBranch(id);
  }

  @Get('institute/:InstituteId')
  @Public()
  async getInstituteBranches(
    @Param('InstituteId', new ParseUUIDPipe()) branchId: string,
    @Query() query: PaginationSearchVisibilityDto,
  ) {
    return await this.branchService.getAllBranches(
      branchId,
      query.limit,
      query.offset,
      query.searchString,
      query.visibility,
    );
  }
  // get, edit , delete branch media => missing
  @Post(':branchId/videos')
  @ApiBody({ type: UploadVideoArrayDto })
  uploadVideos(
    @Param('branchId') branchId: string,
    @Body() videosArray: UploadVideoArrayDto,
  ) {
    return this.branchMediaService.uploadVideos(branchId, videosArray);
  }

  @Get(':branchId/videos/:videoId')
  getVideoData(
    @Param('branchId') branchId: string,
    @Param('videoId') videoId: string,
  ) {
    return this.branchMediaService.getVideo(branchId, videoId);
  }

  @Patch(':branchId/videos')
  @ApiBody({ type: EditVideoDto })
  async editVideo(
    @Param('branchId') branchId: string,
    @Body() body: EditVideoDto,
  ) {
    return this.branchMediaService.editVideo(branchId, body);
  }

  @Delete(':branchId/videos/:videoId')
  async softDeleteVideo(
    @Param('branchId') branchId: string,
    @Param('videoId') videoId: string,
  ) {
    return this.branchMediaService.softDeleteVideo(branchId, videoId);
  }

  @Post(':branchId/images')
  @UseInterceptors(FilesInterceptor('images', 10))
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
    return this.branchMediaService.uploadImagesToImageKit(
      user,
      branchId,
      images,
    );
  }

  @Delete(':branchId/images/:imageId')
  async softDeleteImage(
    @Param('branchId') branchId: string,
    @Param('imageId') imageId: string,
  ) {
    return this.branchMediaService.softDeleteImage(branchId, imageId);
  }

  @Patch(':branchId/images/move')
  @ApiBody({ type: MoveImageDto })
  async moveImage(
    @Param('branchId') branchId: string,
    @Body() body: MoveImageDto,
  ) {
    return this.branchMediaService.moveImageLexorank(branchId, body);
  }

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(B2C_ROLES.ADMIN, B2B_ROLES.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the accommodation to enable or disable visibility',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.branchService.visibilityToggle(id);
  }

  @Delete(':id')
  async deleteBranch(@Param('id') id: string) {
    return this.branchService.deleteBranch(id);
  }
}
