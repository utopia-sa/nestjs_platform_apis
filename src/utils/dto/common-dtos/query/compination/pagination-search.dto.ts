import { IntersectionType } from '@nestjs/swagger';
import { SearchQueryDto } from '../search-query.dto';
import { PaginationQueryDto } from '../pagination-query.dto';

export class PaginationSearchDto extends IntersectionType(
  PaginationQueryDto,
  SearchQueryDto,
) {}
