import { PartialType } from '@nestjs/swagger';

import { CreateDiscountBranchDto } from './create-discount-branch.dto';

export class UpdateDiscountBranchDto extends PartialType(
  CreateDiscountBranchDto,
) {}
