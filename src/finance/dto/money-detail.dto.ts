import { IntersectionType } from '@nestjs/swagger';
import { MoneyTotalDetailDto } from './money-total-detail.dto';
import { MoneyUnitDto } from './money-unit.dto';

export class MoneyDetailDto extends IntersectionType(
  MoneyUnitDto,
  MoneyTotalDetailDto,
) {}