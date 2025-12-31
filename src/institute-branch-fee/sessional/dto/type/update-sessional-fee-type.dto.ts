import { PartialType } from '@nestjs/swagger';
import { CreateSessionalFeeTypeDto } from './create-sessional-fee-type.dto';

export class UpdateSessionalFeeTypeDto extends PartialType(
  CreateSessionalFeeTypeDto,
) {}
