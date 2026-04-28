import { ApiPropertyOptional, IntersectionType } from '@nestjs/swagger';
import { SearchQueryDto } from '../../common';
import { PaginationQueryDto } from '../../common';
import { IsEnum, IsOptional } from 'class-validator';
import { AgentStatus } from '../agent-status.enum';

export class AgentQueryParamDto extends IntersectionType(
  PaginationQueryDto,
  SearchQueryDto,
) {
  @ApiPropertyOptional()
  @IsOptional()
  @IsEnum(AgentStatus)
  status?: AgentStatus;
}
