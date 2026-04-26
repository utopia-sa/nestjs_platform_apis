import { PaginationSearchDto } from 'src/common';
import { QuotationStatusEnum } from 'src/quotations/quptation-status.enum';
import { IsEnum, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class QuotationStatusFilterAndPaginationDto extends PaginationSearchDto {
  @IsOptional()
  @IsEnum(QuotationStatusEnum)
  @ApiPropertyOptional({
    name: 'status',
    description: 'Filter by status',
    enum: QuotationStatusEnum,
    required: false,
  })
  status?: QuotationStatusEnum;
}
