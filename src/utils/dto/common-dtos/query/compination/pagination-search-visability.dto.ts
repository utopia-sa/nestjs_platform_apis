import { IntersectionType } from '@nestjs/swagger';
import { VisibilityQueryDto } from '../visibility-query.dto';
import { SearchQueryDto } from '../search-query.dto';
import { PaginationQueryDto } from '../pagination-query.dto';

export class PaginationSearchVisibilityDto extends IntersectionType(
  PaginationQueryDto,
  SearchQueryDto,
  VisibilityQueryDto,
) {}
