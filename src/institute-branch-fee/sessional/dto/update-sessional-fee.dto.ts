import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateSessionalFeeDto } from './create-sessional-fee.dto';

export class UpdateSessionalFeeDto extends PartialType(
  OmitType(CreateSessionalFeeDto, ['branchId']),
) {}
