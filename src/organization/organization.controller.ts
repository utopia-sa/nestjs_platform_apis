import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Query,
  Param,
  Delete,
  Patch,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { Roles } from '../auth/decorators/role.decorator';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { RoleEnum } from '../user/role.enum';
import { OrganizationService } from './organization.service';
import { CreateAgentDto } from './dto/create-agent.dto';
import { UpdateAgentDto } from './dto/update-agent.dto';
import { PaginationSearchDto } from '../common';
import { AgentQueryParamDto } from './dto/agent-query-param.dto';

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
    @Query() queryParams: AgentQueryParamDto,
  ) {
    return this.organizationService.getAgents(user, queryParams);
  }

  @Get('agent/:id')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  getAgentById(@User() user: JwtPayload, @Param('id') id: string) {
    return this.organizationService.getAgentById(id, user);
  }

  @Patch('agent/:id')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  updateAgent(
    @User() user: JwtPayload,
    @Param('id') id: string,
    @Body() dto: UpdateAgentDto,
  ) {
    return this.organizationService.updateAgent(id, dto, user);
  }

  @Patch('agent/:id/status')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  toggleAgentStatus(@User() user: JwtPayload, @Param('id') id: string) {
    return this.organizationService.toggleAgentStatus(id, user);
  }

  @Delete('agent/:id')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  deleteAgent(@User() user: JwtPayload, @Param('id') id: string) {
    return this.organizationService.deleteAgent(id, user);
  }
}
