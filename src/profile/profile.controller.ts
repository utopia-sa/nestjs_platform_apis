import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  Query,
  Param,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FormdataInterceptor } from 'nestjs-formdata-interceptor';
import { NestedFormDataInterceptor } from 'src/common/interceptors/nested-form-data.interceptor';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProfileService } from './profile.service';
import { PlatformEnum } from '../auth/platform.enum';
import { UpdateProfileDto } from './dto/update-profile.dto';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiQuery,
} from '@nestjs/swagger';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { PaginationQueryDto } from 'src/common';
import { RejectProfileDto } from './b2b/dto/reject-profile.dto';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getProfile(@User() user: JwtPayload) {
    return this.profileService.getProfile(user);
  }

  @Patch()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('Authorization')
  @UseInterceptors(new FormdataInterceptor(), NestedFormDataInterceptor)
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        platform: { type: 'string', enum: ['B2B', 'B2C'] },
        businessProfile: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            phone: { type: 'string' },
            email: { type: 'string' },
            jobTitle: { type: 'string' },
            companyName: { type: 'string' },
            companyCountry: { type: 'string' },
            companyCity: { type: 'string' },
            companyPostalCode: { type: 'string' },
            companyAddress: { type: 'string' },
            certificate: {
              type: 'string',
              format: 'binary',
              description: 'Company certificate file (PDF only)',
            },
          },
        },
        personalProfile: {
          type: 'object',
          properties: {
            name: { type: 'string' },
            phone: { type: 'string' },
            email: { type: 'string' },
          },
        },
      },
    },
  })
  updateProfile(
    @User() user: JwtPayload,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    return this.profileService.updateProfile(user, updateProfileDto);
  }

  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadProfileAvatar(
    @User() user: JwtPayload,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const strategy = this.profileService.getStrategy(
      user.platform as PlatformEnum,
    );
    if (strategy.uploadAvatar) {
      return strategy.uploadAvatar(file, user);
    }
    return { message: 'Avatar upload not supported for this platform' };
  }

  @Post('company-certificates')
  @ApiOperation({ summary: 'Upload company certificate file' })
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
          description: 'Company certificate file',
        },
      },
      required: ['file'],
    },
  })
  uploadCompanyCertificates(
    @User() user: JwtPayload,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.profileService.uploadCompanyCertificates(file, user);
  }

  @Get('agents-profiles-updates-preview/:requestId')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getAgentsProfilesUpdatesPreview(@Param('requestId') requestId: string) {
    return this.profileService.getAgentsProfilesUpdatesPreview(requestId);
  }

  @Get('my-updates-preview')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.AGENT, RoleEnum.ORGANIZATION_ADMIN)
  @ApiQuery({ name: 'requestId', required: false, type: String })
  getMyUpdatesPreview(
    @User() user: JwtPayload,
    @Query('requestId') requestId?: string,
  ) {
    return this.profileService.getMyProfileUpdateRequestPreview(
      user,
      requestId,
    );
  }

  @Get('agents-profiles-updates')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getAgentsProfilesUpdates(@Query() queryParams: PaginationQueryDto) {
    return this.profileService.getAgentsProfilesUpdates(queryParams);
  }

  @Get('agents-profiles')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getAgentsProfiles(@Query() queryParams: PaginationQueryDto) {
    return this.profileService.getAgentsProfiles(queryParams);
  }

  @Get('agents-profiles/:id')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getAgentProfileById(@Param('id') id: string) {
    return this.profileService.getAgentProfileById(id);
  }

  @Patch('agents-profiles/:id/approve')
  @ApiOperation({ summary: 'Approve an agent profile' })
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  approveProfile(@Param('id') id: string, @User() user: JwtPayload) {
    return this.profileService.approveProfileRequest(id, user.id);
  }

  @Patch('agents-profiles/:id/reject')
  @ApiOperation({ summary: 'Reject an agent profile' })
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  rejectProfile(
    @Param('id') id: string,
    @Body() rejectProfileDto: RejectProfileDto,
  ) {
    return this.profileService.rejectProfileRequest(
      id,
      rejectProfileDto.reason,
    );
  }

  @Get('agents-profiles/:id/history')
  @ApiOperation({ summary: 'Get history of agent profile actions' })
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  getProfileHistory(@Param('id') id: string) {
    return this.profileService.getProfileHistory(id);
  }

  @Get('my-requests')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.AGENT, RoleEnum.ORGANIZATION_ADMIN)
  @ApiBearerAuth('Authorization')
  getMyRequests(@User() user: JwtPayload) {
    return this.profileService.getMyRequests(user);
  }
}
