import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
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
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';

import { FilesInterceptor } from '@nestjs/platform-express';
import { Public } from 'src/auth/decorators/public.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { UploadVideoArrayDto } from './dto/upload-videos-array.dto';
import { EditVideoDto } from './dto/edit-video.dto';
import { MoveImageDto } from './dto/arrange-image.dto';
import { searchQueryParamDto } from './dto/search-query.dto';
import { PaginationSearchVisibilityDto } from 'src/utils/dto/common-dtos/pagination-search-visability.dto';

@Controller('i-branches')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
@ApiBearerAuth('Authorization')
export class InstituteBranchesController {
  constructor(private branchService: InstituteBranchesService) {}

  @Get('countries')
  getCountriesOfInstitutes() {
    return this.branchService.getCountriesOfInstitutes();
  }

  @Get('search')
  @Public()
  searchInstituteBranches(@Query() query: searchQueryParamDto) {
    return this.branchService.searchPublicInstitute(query);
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
    return this.branchService.getBranches(id);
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
    @Param('branchId') branchId: string, // Or number, as appropriate
    @Body() videosArray: UploadVideoArrayDto,
  ) {
    return this.branchService.uploadVideos(branchId, videosArray);
  }

  @Get(':branchId/videos/:videoId')
  getVideoData(
    @Param('branchId') branchId: string, // Or number, as appropriate
    @Param('videoId') videoId: string, // Or number, as appropriate
  ) {
    return this.branchService.getVideo(branchId, videoId);
  }

  @Patch(':branchId/videos')
  @ApiBody({ type: EditVideoDto })
  async editVideo(
    @Param('branchId') branchId: string,
    // @Param('videoId') videoId: string,
    @Body() body: EditVideoDto,
  ) {
    return this.branchService.editVideo(branchId, body);
  }

  @Delete(':branchId/videos/:videoId')
  async softDeleteVideo(
    @Param('branchId') branchId: string,
    @Param('videoId') videoId: string,
  ) {
    return this.branchService.softDeleteVideo(branchId, videoId);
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

  @Delete(':branchId/images/:imageId')
  async softDeleteImage(
    @Param('branchId') branchId: string,
    @Param('imageId') imageId: string,
  ) {
    return this.branchService.softDeleteImage(branchId, imageId);
  }

  @Patch(':branchId/images/move')
  @ApiBody({ type: MoveImageDto })
  // @Public()
  async moveImage(
    @Param('branchId') branchId: string,
    @Body() body: MoveImageDto,
  ) {
    return this.branchService.moveImageLexorank(branchId, body);
  }

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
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
