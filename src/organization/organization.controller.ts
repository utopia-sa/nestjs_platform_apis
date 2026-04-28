import { Controller, Post, Body, Get, UseGuards, Query } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { Roles } from '../auth/decorators/role.decorator';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { RoleEnum } from '../user/role.enum';
import { OrganizationService } from './organization.service';
import { CreateAgentDto } from './dto/create-agent.dto';
import { PaginationQueryDto } from '../common';

@ApiTags('Organization')
@Controller('organization')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @Post('create-agent')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  createAgent(@User() user: JwtPayload, @Body() dto: CreateAgentDto) {
    return this.organizationService.createAgent(dto, user);
  }

  @Get('get-agents')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  getAgents(
    @User() user: JwtPayload,
    @Query() queryParams: PaginationQueryDto,
  ) {
    return this.organizationService.getAgents(user, queryParams);
  }
}
