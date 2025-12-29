import { PartialType } from '@nestjs/swagger';
import { CreateOneTimeFeeDto } from './create-one-time-fee.dto';

export class UpdateOneTimeFeeDto extends PartialType(CreateOneTimeFeeDto) {}
