import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PartnerApplicationService } from './partner-application.service';
import { CreatePartnerApplicationDto } from './dto/create-partner-application.dto';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { Roles } from 'src/auth/decorators/role.decorator';
import { ApiBearerAuth, ApiBody, ApiOperation } from '@nestjs/swagger';
import { RoleEnum } from 'src/user/role.enum';
import { Public } from 'src/auth/decorators/public.decorator';
import { PaginationSearchDto } from 'src/utils/dto/common-dtos/query/compination/pagination-search.dto';
import { CreatePartnerApplicationReplyDto } from './dto/reply.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';

@Controller('partner-application')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
@ApiBearerAuth('Authorization')
export class PartnerApplicationController {
  constructor(private readonly partnerService: PartnerApplicationService) {}

  @Post()
  @Public()
  create(@Body() createDto: CreatePartnerApplicationDto) {
    return this.partnerService.create(createDto);
  }

  @Get()
  findAll(@Query() queryParams: PaginationSearchDto) {
    return this.partnerService.findAll(queryParams);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.partnerService.findOne(id);
  }

  @Post('reply/:consultationId')
  @ApiBody({ type: CreatePartnerApplicationReplyDto })
  @ApiOperation({ summary: 'add new consultation' })
  async AddConsultationReply(
    @User() user: JwtPayload,
    @Param('applicationId') applicationId: string,
    @Body() dto: CreatePartnerApplicationReplyDto,
  ) {
    return await this.partnerService.addPartnerApplicationReply(
      user,
      applicationId,
      dto,
    );
  }

  //   @Patch(':id')
  //   update(
  //     @Param('id') id: string,
  //     @Body() updateDto: UpdatePartnerApplicationDto,
  //   ) {
  //     return this.partnerService.update(+id, updateDto);
  //   }

  //   @Delete(':id')
  //   remove(@Param('id') id: string) {
  //     return this.partnerService.remove(+id);
  //   }
}
