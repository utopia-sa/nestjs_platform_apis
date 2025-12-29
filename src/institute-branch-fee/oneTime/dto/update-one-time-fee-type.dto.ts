import { PartialType } from '@nestjs/swagger';
import { CreateOneTimeFeeTypeDto } from './create-one-time-fee-type.dto';

export class UpdateOneTimeTypeDto extends PartialType(
  CreateOneTimeFeeTypeDto,
) {}
