import { PartialType } from '@nestjs/swagger';
import { CreateAirPortFeeTypeDto } from './create-airport-fee-type.dto';

export class UpdateAirportFeeTypeDto extends PartialType(
    CreateAirPortFeeTypeDto,
) { }