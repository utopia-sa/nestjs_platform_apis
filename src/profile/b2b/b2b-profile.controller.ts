import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { B2BProfileService } from './b2b-profile.service';
import { User } from '../../auth/decorators/user.decorator';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { UpdateBusinessProfileDto } from './dto/update-b2b-profile.dto';
import { RolesGuard } from '../../auth/guards/role.guard';
import { Roles } from '../../auth/decorators/role.decorator';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';
import { RoleEnum } from '../../user/role.enum';
import { Public } from '../../auth/decorators/public.decorator';
import { PaginationSearchDto } from '../../common/dto/pagination-search.dto';

@Controller('business-profile')
export class B2BProfileController {
  constructor(private b2bProfileService: B2BProfileService) {}

  @Patch()
  @UseGuards(JwtAuthGuard)
  updateProfileB2B(
    @User() user: JwtPayload,
    @Body() updateProfile: UpdateBusinessProfileDto,
  ) {
    return this.b2bProfileService.updateProfileB2B(user, updateProfile);
  }

  // @Post('partner-application')
  // @Public()
  // create(@Body() createDto: CreatePartnerApplicationDto) {
  //   return this.b2bProfileService.createPartnerApplication(createDto);
  // }

  // @Get('partner-application')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  // @ApiBearerAuth('Authorization')
  // findAll(@Query() queryParams: PaginationSearchDto) {
  //   return this.b2bProfileService.findAllPartnerApplications(queryParams);
  // }

  // @Get('partner-application/:id')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  // @ApiBearerAuth('Authorization')
  // findOne(@Param('id') id: string) {
  //   return this.b2bProfileService.findOnePartnerApplication(id);
  // }

  // @Post('partner-application/reply/:applicationId')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  // @ApiBearerAuth('Authorization')
  // @ApiBody({ type: CreatePartnerApplicationReplyDto })
  // @ApiOperation({ summary: 'add new consultation reply' })
  // async AddConsultationReply(
  //   @User() user: JwtPayload,
  //   @Param('applicationId') applicationId: string,
  //   @Body() dto: CreatePartnerApplicationReplyDto,
  // ) {
  //   return await this.b2bProfileService.addPartnerApplicationReply(
  //     user,
  //     applicationId,
  //     dto,
  //   );
  // }
}
